#!/usr/bin/env node
/**
 * Headless local runtime crawl of every tracked HTML route.
 * Uses only Node's built-ins and Chrome DevTools Protocol; all off-site requests are blocked.
 */
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createServer as createNetServer } from 'node:net';
import { mkdtemp, rm, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const OUTPUT = join(ROOT, 'docs/design-system/runtime-site-audit.json');
const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  '/opt/google/chrome/chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const CHROME = CHROME_CANDIDATES.find(existsSync);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8',
};
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function availablePort() {
  const server = createNetServer();
  await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
  const port = server.address().port;
  await new Promise((resolve) => server.close(resolve));
  return port;
}

function trackedPages() {
  const files = execFileSync('git', ['ls-files', '-z', '*.html'], { cwd: ROOT }).toString().split('\0').filter(Boolean).sort();
  return files.map((file) => ({
    file,
    route: file === 'index.html' ? '/' : file.endsWith('/index.html') ? `/${file.slice(0, -'index.html'.length)}` : `/${file}`,
  }));
}

function createStaticServer() {
  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url || '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(url.pathname);
      let relative = normalize(pathname.replace(/^\/+/, ''));
      if (relative === '.' || relative === '') relative = 'index.html';
      if (relative.startsWith('..') || relative.includes(`${sep}..`)) {
        response.writeHead(403).end('Forbidden');
        return;
      }
      let file = join(ROOT, relative);
      try {
        const info = await stat(file);
        if (info.isDirectory()) file = join(file, 'index.html');
      } catch {}
      const real = resolve(file);
      if (real !== ROOT && !real.startsWith(`${ROOT}${sep}`)) {
        response.writeHead(403).end('Forbidden');
        return;
      }
      const data = await readFile(real);
      response.writeHead(200, {
        'Content-Type': MIME[extname(real).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      response.end(data);
    } catch {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    }
  });
}

async function connectCdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  let nextId = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.method) {
      for (const handler of listeners.get(message.method) || []) handler(message.params || {});
    }
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      message.error ? reject(new Error(message.error.message)) : resolve(message.result || {});
    }
  });
  return {
    command(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = ++nextId;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    on(method, handler) {
      const items = listeners.get(method) || [];
      items.push(handler);
      listeners.set(method, items);
    },
    close() { ws.close(); },
  };
}

async function main() {
  if (!CHROME) throw new Error('Chrome not found; set CHROME_BIN to a Chrome/Chromium executable.');
  const pages = trackedPages();
  const profile = await mkdtemp('/tmp/nubart-phase0-chrome-');
  const http = createStaticServer();
  await new Promise((resolve, reject) => http.listen(0, '127.0.0.1', resolve).once('error', reject));
  const sitePort = http.address().port;
  const debugPort = await availablePort();
  const browser = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--no-first-run',
    '--no-default-browser-check', '--disable-extensions', '--remote-allow-origins=*', `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });
  let cdp;
  try {
    let version;
    for (let attempt = 0; attempt < 80; attempt++) {
      try {
        const response = await fetch(`http://127.0.0.1:${debugPort}/json/version`);
        if (response.ok) { version = await response.json(); break; }
      } catch {}
      await sleep(100);
    }
    if (!version) throw new Error('Chrome DevTools endpoint did not start.');
    const targetResponse = await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' });
    const target = await targetResponse.json();
    cdp = await connectCdp(target.webSocketDebuggerUrl);

    let current = null;
    const requestUrls = new Map();
    const pendingLocal = new Set();
    cdp.on('Network.requestWillBeSent', ({ requestId, request }) => {
      requestUrls.set(requestId, request.url);
      if (request.url.startsWith(`http://127.0.0.1:${sitePort}/`)) pendingLocal.add(requestId);
      current?.requests.add(request.url);
    });
    cdp.on('Network.responseReceived', ({ requestId, response }) => {
      const url = response.url;
      if (url.startsWith(`http://127.0.0.1:${sitePort}/`)) {
        current?.responses.push({ url, status: response.status, resourceType: response.type });
      }
    });
    cdp.on('Network.loadingFinished', ({ requestId }) => pendingLocal.delete(requestId));
    cdp.on('Network.loadingFailed', ({ requestId, errorText }) => {
      const url = requestUrls.get(requestId) || '';
      pendingLocal.delete(requestId);
      if (url.startsWith(`http://127.0.0.1:${sitePort}/`)) current?.failures.push({ url, error: errorText });
    });
    cdp.on('Fetch.requestPaused', ({ requestId, request }) => {
      if (request.url.startsWith(`http://127.0.0.1:${sitePort}/`)) {
        cdp.command('Fetch.continueRequest', { requestId }).catch(() => {});
      } else {
        current?.externalBlocked.add(new URL(request.url).hostname);
        cdp.command('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }).catch(() => {});
      }
    });
    cdp.on('Runtime.exceptionThrown', ({ exceptionDetails }) => {
      current?.exceptions.push({
        text: exceptionDetails.text,
        description: exceptionDetails.exception?.description,
        url: exceptionDetails.url,
        line: exceptionDetails.lineNumber,
      });
    });

    await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map((method) => cdp.command(method)));
    await cdp.command('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.command('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });
    const results = [];
    for (let index = 0; index < pages.length; index++) {
      const page = pages[index];
      current = { requests: new Set(), responses: [], failures: [], exceptions: [], externalBlocked: new Set() };
      await cdp.command('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
      const encodedRoute = encodeURI(page.route);
      await cdp.command('Page.navigate', { url: `http://127.0.0.1:${sitePort}${encodedRoute}` });
      const deadline = Date.now() + 12000;
      let dom;
      while (Date.now() < deadline) {
        try {
          dom = await cdp.command('Runtime.evaluate', {
            expression: `(() => ({ready:document.readyState,title:document.title,lang:document.documentElement.lang||'',dir:document.documentElement.dir||'ltr',h1:document.querySelector('h1')?.innerText||'',bodyChars:document.body?.innerText.length||0,scrollWidth:document.documentElement.scrollWidth,viewport:innerWidth,canonical:document.querySelector('link[rel=canonical]')?.href||null,robots:document.querySelector('meta[name=robots]')?.content||null}))()`,
            returnByValue: true,
          });
          dom = dom.result?.value;
          if (dom?.ready === 'complete' || dom?.ready === 'interactive') break;
        } catch {}
        await sleep(40);
      }
      // Traverse the document so native lazy media and scroll-triggered local assets are requested.
      if (dom?.bodyChars) {
        await cdp.command('Runtime.evaluate', {
          expression: `new Promise(resolve => { let y=0, n=0; const step=()=>{ const h=document.documentElement.scrollHeight; y=Math.min(y+Math.max(innerHeight,700),h); window.scrollTo(0,y); if(y>=h||++n>=40){window.scrollTo(0,0);resolve(true)}else setTimeout(step,30) }; step() })`,
          awaitPromise: true,
        });
      }
      const idleUntil = Date.now() + 900;
      let idleSince = Date.now();
      while (Date.now() < idleUntil) {
        if (pendingLocal.size === 0) {
          if (Date.now() - idleSince > 180) break;
        } else idleSince = Date.now();
        await sleep(35);
      }
      const localResponses = current.responses.filter((item) => item.url.startsWith(`http://127.0.0.1:${sitePort}/`));
      const badResponses = localResponses.filter((item) => item.status >= 400);
      results.push({
        file: page.file, route: page.route, ...dom,
        localRequestCount: localResponses.length,
        localBadResponses: badResponses,
        localFailures: current.failures,
        externalHostsBlocked: [...current.externalBlocked].sort(),
        exceptions: current.exceptions,
      });
      if ((index + 1) % 50 === 0) console.error(`Runtime crawl: ${index + 1}/${pages.length}`);
    }
    const badPages = results.filter((page) => page.localBadResponses.length || page.localFailures.length);
    const malformedPages = results.filter((page) => page.ready !== 'complete' && page.ready !== 'interactive');
    const exceptionsByText = new Map();
    for (const page of results) for (const exception of page.exceptions) {
      const key = exception.description || exception.text || 'Unknown exception';
      const pagesWith = exceptionsByText.get(key) || new Set();
      pagesWith.add(page.file);
      exceptionsByText.set(key, pagesWith);
    }
    const report = {
      generated_by: '.claude/scripts/audit-runtime-site.mjs',
      branch: execFileSync('git', ['branch', '--show-current'], { cwd: ROOT }).toString().trim(),
      upstream_master: execFileSync('git', ['rev-parse', 'upstream/master'], { cwd: ROOT }).toString().trim(),
      browser: version.Browser,
      tracked_html_count: pages.length,
      viewport: { width: 1440, height: 1000 },
      external_network: 'All non-local requests were blocked before network access; no form, analytics, consent or video vendor received a request.',
      crawl_scope: 'Each tracked HTML page was loaded from the static checkout root at its public-style route and scrolled to trigger lazy resources. This verifies local first-party runtime output, not the live production CDN/edge configuration or vendor-hosted flows.',
      pages_with_local_request_errors: badPages.map((page) => ({ file: page.file, badResponses: page.localBadResponses, failures: page.localFailures })),
      pages_not_reaching_interactive_ready_state: malformedPages.map((page) => page.file),
      runtime_exception_groups: [...exceptionsByText].map(([message, pageSet]) => ({ message, page_count: pageSet.size, example_pages: [...pageSet].sort().slice(0, 20) })).sort((a, b) => b.page_count - a.page_count),
      pages: results,
    };
    const fs = await import('node:fs/promises');
    await fs.writeFile(OUTPUT, `${JSON.stringify(report, null, 2)}\n`);
    console.log(`Wrote ${OUTPUT}: ${results.length} pages, ${badPages.length} with local request failures, ${malformedPages.length} not ready.`);
    console.log(`Runtime exception groups: ${report.runtime_exception_groups.length}; external requests blocked before leaving localhost.`);
  } finally {
    cdp?.close();
    const exited = browser.exitCode !== null
      ? Promise.resolve()
      : new Promise((resolve) => browser.once('exit', resolve));
    browser.kill('SIGTERM');
    await Promise.race([exited, sleep(4000)]);
    if (browser.exitCode === null) {
      browser.kill('SIGKILL');
      await Promise.race([exited, sleep(1000)]);
    }
    await new Promise((resolve) => http.close(resolve));
    for (let attempt = 0; attempt < 6; attempt++) {
      try {
        await rm(profile, { recursive: true, force: true });
        break;
      } catch (error) {
        if (error.code !== 'ENOTEMPTY' || attempt === 5) throw error;
        await sleep(250);
      }
    }
  }
}

main().catch((error) => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
