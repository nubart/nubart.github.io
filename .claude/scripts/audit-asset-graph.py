#!/usr/bin/env python3
"""Build a static transitive CSS/JS asset graph from the checked-in route inventory."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[2]
INVENTORY = ROOT / "docs/design-system/site-inventory.json"
OUT = ROOT / "docs/design-system/asset-dependency-audit.json"

CSS_IMPORT = re.compile(r'''@import\s+(?:url\(\s*)?["']?([^"'\s;)]+)''', re.I)
CSS_URL = re.compile(r'''url\(\s*(?:["']([^"']+)["']|([^)]*?))\s*\)''', re.I)
JS_MODULE = re.compile(r'''(?:\bimport\s*(?:[^"']*?\sfrom\s*)?|\bexport\s+[^"']*?\sfrom\s*)["']([^"']+)["']''')
JS_LOADER = re.compile(r'''(?:\b(?:script|worker)\.src\s*=|\bimportScripts\s*\(|\bnew\s+Worker\s*\([^)]*?|\bfetch\s*\()\s*(?:new\s+URL\s*\()?\s*["']([^"']+)["']''', re.I)
INLINE_SCRIPT = re.compile(r'''<script\b([^>]*)>(.*?)</script\s*>''', re.I | re.S)
INLINE_STYLE = re.compile(r'''<style\b[^>]*>(.*?)</style\s*>''', re.I | re.S)
INLINE_STYLE_ATTR = re.compile(r'''\bstyle\s*=\s*(["'])(.*?)\1''', re.I | re.S)
INLINE_EXTERNAL = re.compile(r'''(?:https?:)?//[A-Za-z0-9.-]+(?:\.[A-Za-z]{2,})(?:/[^\s"'<>)]*)?''')


def resolve_ref(ref: str, base: str) -> str | None:
    ref = ref.strip().strip("\"'")
    if not ref or ref.startswith(("#", "data:", "blob:", "javascript:", "mailto:", "tel:")):
        return None
    parsed = urlparse(ref)
    if parsed.scheme and parsed.scheme not in {"file"}:
        return None
    raw = unquote(parsed.path)
    if not raw:
        return None
    target = ROOT / raw.lstrip("/") if raw.startswith("/") else ROOT / Path(base).parent / raw
    try:
        return target.resolve().relative_to(ROOT.resolve()).as_posix()
    except ValueError:
        return None


def external_host(ref: str) -> str | None:
    host = urlparse(ref if not ref.startswith("//") else "https:" + ref).hostname
    return host.lower() if host else None


def local_or_external(ref: str, base: str) -> dict:
    host = external_host(ref)
    if host:
        return {"reference": ref.strip(), "external_host": host}
    target = resolve_ref(ref, base)
    if target is None:
        return {"reference": ref.strip(), "kind": "inline-or-fragment"}
    return {"reference": ref.strip(), "path": target, "exists": (ROOT / target).is_file()}


def read_asset(path: str) -> str:
    return (ROOT / path).read_text(encoding="utf-8", errors="replace")


def css_references(text: str, base: str) -> tuple[list[dict], list[dict]]:
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    imports = []
    for match in CSS_IMPORT.finditer(text):
        item = local_or_external(match.group(1), base)
        item["type"] = "css-import"
        imports.append(item)
    urls = []
    for match in CSS_URL.finditer(text):
        ref = (match.group(1) or match.group(2) or "").strip().strip("\"'")
        if not ref or ref.lower().startswith(("data:", "#")):
            continue
        item = local_or_external(ref, base)
        item["type"] = "css-url"
        urls.append(item)
    return imports, urls


def css_dependencies(path: str) -> tuple[list[dict], list[dict]]:
    return css_references(read_asset(path), path)


def js_dependencies(path: str) -> tuple[list[dict], list[dict]]:
    text = re.sub(r"/\*.*?\*/", "", read_asset(path), flags=re.S)
    text = re.sub(r"(?m)^\s*//.*?$", "", text)
    modules = []
    for match in JS_MODULE.finditer(text):
        item = local_or_external(match.group(1), path)
        item["type"] = "js-module"
        modules.append(item)
    loaders = []
    for match in JS_LOADER.finditer(text):
        item = local_or_external(match.group(1), path)
        item["type"] = "js-loader-literal"
        loaders.append(item)
    return modules, loaders


def main() -> int:
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--check", action="store_true", help="fail if the checked-in asset graph is stale")
    args = cli.parse_args()
    if not INVENTORY.exists():
        print(f"Missing {INVENTORY.relative_to(ROOT)}; generate the site inventory first.", file=sys.stderr)
        return 2
    inventory = json.loads(INVENTORY.read_text(encoding="utf-8"))
    routes = inventory["routes"]
    consumers: dict[str, set[str]] = defaultdict(set)
    direct_refs: dict[str, list[dict]] = defaultdict(list)
    external_direct: dict[str, set[str]] = defaultdict(set)
    missing_direct = []
    missing_inline_css = []
    ignored_cloudflare = []
    inline_style_resources = []
    inline_style_hosts: dict[str, set[str]] = defaultdict(set)
    inline_external: dict[str, set[str]] = defaultdict(set)
    inline_urls: dict[str, set[str]] = defaultdict(set)
    direct_css: set[str] = set()
    direct_js: set[str] = set()

    for route in routes:
        file = route["file"]
        for kind in ("stylesheets", "scripts"):
            for ref in route[kind]:
                host = external_host(ref)
                if host:
                    external_direct[host].add(file)
                    continue
                local = resolve_ref(ref, file)
                if not local:
                    continue
                consumers[local].add(file)
                direct_refs[local].append({"route": file, "kind": "stylesheet" if kind == "stylesheets" else "script", "reference": ref})
                if not (ROOT / local).is_file():
                    if local.startswith("cdn-cgi/"):
                        ignored_cloudflare.append({"route": file, "reference": ref, "path": local})
                    else:
                        missing_direct.append({"route": file, "reference": ref, "path": local})
                elif kind == "stylesheets":
                    direct_css.add(local)
                else:
                    direct_js.add(local)

    for route in routes:
        file = route["file"]
        text = (ROOT / file).read_text(encoding="utf-8", errors="replace")
        style_blocks = INLINE_STYLE.findall(text)
        style_blocks.extend(value for _, value in INLINE_STYLE_ATTR.findall(text))
        for block in style_blocks:
            imports, urls = css_references(block, file)
            for item in imports:
                host = item.get("external_host")
                if host:
                    inline_style_hosts[host].add(file)
                    continue
                path = item.get("path")
                if not path:
                    continue
                if not item.get("exists"):
                    missing_inline_css.append({"route": file, **item, "type": "inline-css-import"})
                else:
                    consumers[path].add(file)
                    direct_refs[path].append({"route": file, "kind": "inline-css-import", "reference": item["reference"]})
                    if path.lower().endswith(".css"):
                        direct_css.add(path)
            for item in urls:
                host = item.get("external_host")
                if host:
                    inline_style_hosts[host].add(file)
                elif item.get("path"):
                    if not item.get("exists"):
                        missing_inline_css.append({"route": file, **item, "type": "inline-css-url"})
                    else:
                        inline_style_resources.append({"route": file, **item})

    css_nodes: dict[str, dict] = {}
    css_seen: set[str] = set()
    css_queue = list(sorted(direct_css))
    css_consumers: dict[str, set[str]] = defaultdict(set)
    for item in inline_style_resources:
        css_consumers[item["path"]].add(item["route"])
    while css_queue:
        path = css_queue.pop()
        if path in css_seen or not (ROOT / path).is_file():
            continue
        css_seen.add(path)
        imports, urls = css_dependencies(path)
        css_nodes[path] = {"direct_route_count": len(consumers.get(path, set())), "imports": imports, "urls": urls, "bytes": (ROOT / path).stat().st_size}
        for route in consumers.get(path, set()):
            css_consumers[path].add(route)
        for item in imports:
            child = item.get("path")
            if child and item.get("exists") and child.lower().endswith(".css"):
                css_queue.append(child)
                for route in consumers.get(path, set()):
                    css_consumers[child].add(route)
        for item in urls:
            host = item.get("external_host")
            if host:
                for route in consumers.get(path, set()):
                    external_direct[host].add(route)
            child = item.get("path")
            if child and item.get("exists"):
                for route in consumers.get(path, set()):
                    css_consumers[child].add(route)

    # Scan inline scripts separately; these may bootstrap GTM or other remote services.
    for route in routes:
        file = route["file"]
        text = (ROOT / file).read_text(encoding="utf-8", errors="replace")
        for attrs, body in INLINE_SCRIPT.findall(text):
            if re.search(r"\bsrc\s*=", attrs, re.I) or re.search(r"\btype\s*=\s*[\"']application/ld\+json", attrs, re.I):
                continue
            for match in INLINE_EXTERNAL.finditer(body):
                ref = match.group(0).rstrip(".,;:}")
                host = external_host(ref)
                if host:
                    inline_external[host].add(file)
                    inline_urls[host].add(ref)

    # Propagate CSS consumers through nested imports and CSS-linked resources.
    changed = True
    while changed:
        changed = False
        for parent, node in css_nodes.items():
            for item in node["imports"] + node["urls"]:
                child = item.get("path")
                if not child:
                    continue
                before = len(css_consumers[child])
                css_consumers[child].update(css_consumers[parent])
                changed |= len(css_consumers[child]) != before

    js_nodes: dict[str, dict] = {}
    js_seen: set[str] = set()
    js_queue = list(sorted(direct_js))
    js_consumers: dict[str, set[str]] = defaultdict(set)
    for path in direct_js:
        js_consumers[path].update(consumers.get(path, set()))
    while js_queue:
        path = js_queue.pop()
        if path in js_seen or not (ROOT / path).is_file() or Path(path).suffix.lower() not in {".js", ".mjs"}:
            continue
        js_seen.add(path)
        modules, loaders = js_dependencies(path)
        js_nodes[path] = {"direct_route_count": len(consumers.get(path, set())), "modules": modules, "literal_loaders": loaders, "bytes": (ROOT / path).stat().st_size}
        for item in modules + loaders:
            child = item.get("path")
            if child and item.get("exists") and Path(child).suffix.lower() in {".js", ".mjs"}:
                js_queue.append(child)
                js_consumers[child].update(js_consumers[path])

    # Propagate consumers through imported modules/workers and collect reachable external hosts.
    changed = True
    while changed:
        changed = False
        for parent, node in js_nodes.items():
            refs = node["modules"] + node["literal_loaders"]
            for item in refs:
                child = item.get("path")
                if child and child in js_consumers:
                    before = len(js_consumers[child])
                    js_consumers[child].update(js_consumers[parent])
                    changed |= len(js_consumers[child]) != before

    # Report CSS and JS literal references that point at absent local files.
    missing_transitive = []
    external_dynamic = defaultdict(set)
    for collection, nodes in (("css", css_nodes), ("js", js_nodes)):
        for source, node in nodes.items():
            refs = node["imports"] + node["urls"] if collection == "css" else node["modules"] + node["literal_loaders"]
            source_consumers = css_consumers[source] if collection == "css" else js_consumers[source]
            for item in refs:
                if item.get("path") and not item.get("exists"):
                    missing_transitive.append({"source": source, "reference": item["reference"], "path": item["path"], "type": item["type"]})
                if item.get("external_host"):
                    external_dynamic[item["external_host"]].update(source_consumers)

    asset_pages = []
    for path in sorted(set(consumers) | set(css_consumers) | set(js_consumers)):
        refs = direct_refs.get(path, [])
        asset_pages.append({
            "path": path,
            "direct_route_count": len(consumers.get(path, set())),
            "reachable_route_count": len(css_consumers.get(path, set()) | js_consumers.get(path, set())),
            "direct_reference_kinds": sorted({item["kind"] for item in refs}),
            "bytes": (ROOT / path).stat().st_size if (ROOT / path).is_file() else None,
        })

    combined_external: dict[str, set[str]] = defaultdict(set)
    for host, pages in inline_style_hosts.items():
        combined_external[host].update(pages)
    for route in routes:
        for host in route["external_dependency_hosts"]:
            combined_external[host].add(route["file"])
    for host, pages in external_direct.items():
        combined_external[host].update(pages)
    for host, pages in external_dynamic.items():
        combined_external[host].update(pages)
    for host, pages in inline_external.items():
        combined_external[host].update(pages)

    manifest = {
        "generated_by": ".claude/scripts/audit-asset-graph.py",
        "site_inventory_upstream_master": inventory.get("upstream_master"),
        "site_inventory_sha256": hashlib.sha256(INVENTORY.read_bytes()).hexdigest(),
        "tracked_html_count": inventory.get("tracked_html_count"),
        "direct_local_asset_count": len(consumers),
        "direct_stylesheet_count": len(direct_css),
        "direct_script_count": len(direct_js),
        "css_nodes_scanned": len(css_nodes),
        "js_nodes_scanned": len(js_nodes),
        "missing_direct_assets": missing_direct,
        "ignored_cloudflare_injected_assets": ignored_cloudflare,
        "missing_transitive_assets": missing_transitive,
        "missing_inline_css_assets": missing_inline_css,
        "external_hosts_in_direct_asset_tags_or_css": {host: {"routes": len(pages), "example_pages": sorted(pages)[:8]} for host, pages in sorted(external_direct.items())},
        "dynamic_external_hosts_from_literal_css_js_references": {host: {"routes": len(pages), "example_pages": sorted(pages)[:8]} for host, pages in sorted(external_dynamic.items())},
        "external_hosts_in_inline_scripts": {host: {"routes": len(pages), "example_pages": sorted(pages)[:8], "urls": sorted(inline_urls[host])[:12]} for host, pages in sorted(inline_external.items())},
        "external_hosts_in_inline_styles": {host: {"routes": len(pages), "example_pages": sorted(pages)[:8]} for host, pages in sorted(inline_style_hosts.items())},
        "combined_external_host_route_counts": {host: {"routes": len(pages)} for host, pages in sorted(combined_external.items())},
        "css_graph": css_nodes,
        "js_graph": js_nodes,
        "assets": asset_pages,
        "scope_note": "Static source scan only: CSS @import/url() and literal JS module/worker/script.src/fetch references. Dynamic string construction, DOM-generated requests, external script internals and runtime behavior require browser/network observation.",
    }
    generated = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    if args.check:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != generated:
            print(f"Stale asset graph: regenerate with python3 {Path(__file__).relative_to(ROOT)}")
            return 1
        print(f"Asset graph is current: {len(direct_css)} CSS and {len(direct_js)} JS assets, {len(missing_direct)} missing direct, {len(missing_transitive)} missing transitive.")
    else:
        OUT.write_text(generated, encoding="utf-8")
        print(f"Wrote {OUT.relative_to(ROOT)}: {len(direct_css)} CSS and {len(direct_js)} JS assets, {len(missing_direct)} missing direct, {len(missing_transitive)} missing transitive.")
    print("External hosts:", json.dumps({host: len(pages) for host, pages in sorted(external_direct.items())}, sort_keys=True))
    return 0


if __name__ == "__main__":
    sys.exit(main())
