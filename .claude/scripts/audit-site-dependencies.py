#!/usr/bin/env python3
"""Generate a route and direct-dependency inventory for the static Nubart site."""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "docs/design-system/site-inventory.json"
LEGACY_ALLOWLIST = ROOT / "docs/design-system/legacy-dependency-allowlist.json"
LOCALES = {"bg", "ca", "de", "el", "es", "fr", "he", "it", "ja", "nl", "pl", "pt-br"}
SPECIAL_TOP = {"assets", "docs", "research", "plugins", "img", "js", "less", "sass"}
LEGACY_PATTERNS = {
    "bootstrap": re.compile(r"(?:^|/)bootstrap(?:/|[-.]|$)|bootstrap(?:\.bundle)?(?:\.min)?\.(?:css|js)", re.I),
    "bootstrap-icons": re.compile(r"bootstrap-icons|bootstrap-icons\.css", re.I),
    "mdb": re.compile(r"(?:^|/)mdb(?:\.min)?\.(?:css|js)", re.I),
    "dewi-css": re.compile(r"(?:^|/)(?:style|custom)\.css(?:$|\?)", re.I),
    "dewi-js": re.compile(r"(?:^|/)main(?:-min)?\.js(?:$|\?)", re.I),
}


def git_paths() -> list[str]:
    data = subprocess.check_output(["git", "ls-files", "-z", "*.html"], cwd=ROOT)
    return [p for p in data.decode().split("\0") if p]



def get_upstream_commit() -> str | None:
    try:
        return subprocess.check_output(["git", "rev-parse", "upstream/master"], cwd=ROOT, text=True).strip()
    except subprocess.CalledProcessError:
        return None


def clean_url(value: str) -> str:
    return value.strip().strip('"\'')


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stylesheets: list[str] = []
        self.scripts: list[str] = []
        self.forms: list[dict[str, str | None]] = []
        self.form_ctas: list[dict[str, str | None]] = []
        self.iframes: list[dict[str, str | None]] = []
        self.media: list[dict[str, str | None]] = []
        self.metas: list[dict[str, str]] = []
        self.canonicals: list[str] = []
        self.alternates: list[dict[str, str | None]] = []
        self.class_tokens: Counter[str] = Counter()
        self.bootstrap_data_attrs: Counter[str] = Counter()
        self.icons: Counter[str] = Counter()
        self.shared_header = False
        self.shared_footer = False
        self.robots: list[str] = []
        self.title_parts: list[str] = []
        self.h1_parts: list[list[str]] = []
        self._title_depth = 0
        self._h1_depth = 0
        self._in_form = False
        self._form: dict[str, str | None] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k.lower(): (v or "") for k, v in attrs}
        if tag == "link":
            rel = set(a.get("rel", "").lower().split())
            href = clean_url(a.get("href", ""))
            if "stylesheet" in rel and href:
                self.stylesheets.append(href)
            if "canonical" in rel and href:
                self.canonicals.append(href)
            if "alternate" in rel and href:
                self.alternates.append({"href": href, "hreflang": a.get("hreflang") or None})
        if tag == "script" and a.get("src"):
            self.scripts.append(clean_url(a["src"]))
        if tag == "title":
            self._title_depth += 1
        if tag == "h1":
            self._h1_depth += 1
            if self._h1_depth == 1:
                self.h1_parts.append([])
        if tag == "meta":
            item = {k: v for k, v in a.items() if k in {"name", "property", "content", "http-equiv"}}
            self.metas.append(item)
            if a.get("name", "").lower() in {"robots", "googlebot"} and "noindex" in a.get("content", "").lower():
                self.robots.append(a["content"])
        if "class" in a:
            tokens = a["class"].split()
            self.class_tokens.update(tokens)
            for token in tokens:
                if token == "bi" or token.startswith("bi-"):
                    self.icons[token] += 1
        for name in a:
            if name.startswith("data-bs-"):
                self.bootstrap_data_attrs[name] += 1
        if tag in {"a", "button"} and (any(re.match(r"(?:data-nb-(?:trial|zoho|form)|data-hs-form)", k) for k in a) or re.search(r"(?:zohopublic|hsforms)", a.get("href", ""), re.I)):
            item = {"tag": tag, "href": a.get("href") or None, "form_hook": next((k for k in a if re.match(r"(?:data-nb-(?:trial|zoho|form)|data-hs-form)", k)), None)}
            if item not in self.form_ctas:
                self.form_ctas.append(item)
        if tag == "form":
            self._in_form = True
            self._form = {"action": a.get("action") or None, "method": a.get("method") or None, "id": a.get("id") or None, "class": a.get("class") or None}
            self.forms.append(self._form)
        if tag == "iframe":
            self.iframes.append({"src": a.get("src") or None, "title": a.get("title") or None})
        if tag in {"img", "video", "audio", "source"}:
            src = a.get("src") or a.get("data-src") or None
            if src or a.get("srcset"):
                self.media.append({"tag": tag, "src": src, "srcset": a.get("srcset") or None})
        if tag == "header" and "nubart:header:start" in " ".join(self.class_tokens):
            self.shared_header = True

    def handle_data(self, data: str) -> None:
        if self._title_depth:
            self.title_parts.append(data)
        if self._h1_depth and self.h1_parts:
            self.h1_parts[-1].append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "title" and self._title_depth:
            self._title_depth -= 1
        if tag == "h1" and self._h1_depth:
            self._h1_depth -= 1
        if tag == "form":
            self._in_form = False
            self._form = None

    def handle_comment(self, data: str) -> None:
        if "nubart:header:start" in data:
            self.shared_header = True
        if "nubart:footer:start" in data:
            self.shared_footer = True


def route_for(path: str) -> str:
    p = PurePosixPath(path)
    if p.name == "index.html":
        return "/" if len(p.parts) == 1 else "/" + "/".join(p.parts[:-1]) + "/"
    return "/" + path


def locale_for(path: str) -> str:
    first = PurePosixPath(path).parts[0]
    return first if first in LOCALES else "en"


def family_for(path: str, content: str, classes: Counter[str], locale: str) -> str:
    p = PurePosixPath(path)
    lower = path.lower()
    if path == "redirect-handler.html" or "http-equiv=\"refresh\"" in content.lower() or "location.replace(" in content:
        return "redirect-or-routing"
    if "da-pr-eu" in lower or "data-processing-agreement" in lower:
        return "data-protection-document"
    if "terms" in p.name.lower() or "signature" in lower or "legal-notice" in lower or "privacy-policy" in lower or "data-policy" in lower:
        return "legal-contract-or-privacy"
    if any(part in lower for part in ("research/", "internal", "proposal", "comparison-preview")):
        return "internal-research-owner-review"
    if "portfolio/" in lower and p.name != "index.html":
        return "customer-story"
    if p.name == "index.html" and len(p.parts) > 1 and p.parts[-2] in {"x-blog", "blog"}:
        return "blog-hub"
    if any(x in lower for x in ("blog/", "x-blog/")) or "nubart-article.css" in content or re.search(r'"@type"\s*:\s*"(?:Article|TechArticle)"', content):
        return "editorial-article"
    if "portfolio/" in lower or "clientes-proyectos" in lower or "kunden/" in lower or "klanten-projecten" in lower or "progetti-clienti" in lower:
        return "customer-catalog"
    if any(x in lower for x in ("customers/", "klienten/", "klienci/")) and p.name != "index.html":
        return "customer-story"
    if any(x in lower for x in ("instruction", "manual", "trial", "prepared-test", "demo", "quote", "data-policy", "terms")):
        return "support-trial-or-reference"
    if any(x in lower for x in ("ar-game-quiz", "digital-campus-tour", "zoo-guide", "nubart-guide-ai")):
        return "product-feature-landing"
    if p.name == "index.html" and len(p.parts) == 1:
        return "homepage"
    if p.name == "index.html":
        return "product-or-section-landing"
    if any(x in lower for x in ("signature", "thankyou", "contract", "crew-sheet", "print")) or "@media print" in content:
        return "print-or-transactional"
    if len(p.parts) == 1:
        return "root-public-page"
    if locale_for(path) != "en":
        return "localized-public-page"
    return "english-public-page-review"


def sitemap_routes() -> set[str]:
    path = ROOT / "sitemap.xml"
    if not path.exists():
        return set()
    tree = ET.parse(path)
    out = set()
    for el in tree.iter():
        if el.tag.rsplit("}", 1)[-1] == "loc" and el.text:
            parsed = urlparse(el.text.strip())
            route = unquote(parsed.path or "/")
            out.add(route)
    return out


def resolve_local(ref: str, page: str) -> str | None:
    value = clean_url(ref)
    if not value or value.startswith(("#", "//", "data:", "blob:", "javascript:", "mailto:", "tel:")):
        return None
    parsed = urlparse(value)
    if parsed.scheme and parsed.scheme not in {"file"}:
        return None
    raw = unquote(parsed.path)
    if raw.startswith("/"):
        target = ROOT / raw.lstrip("/")
    else:
        target = ROOT / Path(page).parent / raw
    try:
        return target.resolve().relative_to(ROOT.resolve()).as_posix()
    except ValueError:
        return None


def external_hosts(refs: list[str]) -> list[str]:
    hosts = set()
    for ref in refs:
        host = urlparse(ref).hostname
        if host:
            hosts.add(host.lower())
    return sorted(hosts)


def legacy_names(refs: list[str]) -> list[str]:
    names = set()
    for ref in refs:
        for name, pattern in LEGACY_PATTERNS.items():
            if pattern.search(ref):
                names.add(name)
    return sorted(names)


def legacy_allowlist(records: list[dict]) -> dict:
    return {
        "generated_by": ".claude/scripts/audit-site-dependencies.py",
        "scope": "Direct legacy stylesheet/script references in tracked HTML. Dynamic/runtime references are audited separately.",
        "routes": {
            record["file"]: record["legacy_dependencies"]
            for record in records
            if record["legacy_dependencies"]
        },
    }


def allowlist_changes(current: dict, baseline: dict) -> tuple[list[tuple[str, str]], list[tuple[str, str]]]:
    current_pairs = {(route, dep) for route, deps in current.get("routes", {}).items() for dep in deps}
    baseline_pairs = {(route, dep) for route, deps in baseline.get("routes", {}).items() for dep in deps}
    return sorted(current_pairs - baseline_pairs), sorted(baseline_pairs - current_pairs)


def main() -> int:
    cli = argparse.ArgumentParser(description=__doc__)
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument("--check", action="store_true", help="fail if inventory or legacy allowlist is stale")
    mode.add_argument("--update-legacy-allowlist", action="store_true", help="regenerate the inventory and explicitly approve the current direct legacy-reference set")
    args = cli.parse_args()
    files = git_paths()
    sitemap = sitemap_routes()
    records = []
    for rel in files:
        path = ROOT / rel
        text = path.read_text(encoding="utf-8", errors="replace")
        parser = PageParser()
        try:
            parser.feed(text)
        except Exception:
            pass
        route = route_for(rel)
        in_sitemap = route in sitemap
        meta_robots = [m.get("content", "") for m in parser.metas if m.get("name", "").lower() in {"robots", "googlebot"}]
        noindex = any("noindex" in value.lower() for value in meta_robots)
        styles = parser.stylesheets
        scripts = parser.scripts
        refs = styles + scripts
        external_refs = refs + [frame.get("src") or "" for frame in parser.iframes]
        form_config_urls = sorted(set(re.findall(r'''https?://[^\s"']*(?:zohopublic|hsforms)[^\s"']*''', text, re.I)))
        direct_legacy = legacy_names(refs)
        classes = parser.class_tokens
        bs_classes = sorted(token for token in classes if re.match(r"^(?:container(?:-fluid)?|row|col(?:-|$)|g-[0-9]|d-(?:none|block|inline|flex)|(?:m|p)[trblxy]?-\d|text-(?:center|left|right|muted|white)|fw-(?:bold|semibold|normal)|navbar|nav-link|btn(?:-|$)|card(?:-|$)|modal|accordion|carousel|collapse|ratio(?:-|$)|bi(?:-|$))", token))
        special = family_for(rel, text, classes, locale_for(rel))
        if rel == "thankyou.html" or "transcript-processing-request" in rel:
            special = "transactional-document"
        if rel.startswith("research/"):
            special = "internal-research-owner-review"
        missing_local = []
        for ref in refs:
            local = resolve_local(ref, rel)
            if local and not local.startswith("cdn-cgi/") and not (ROOT / local).exists():
                missing_local.append({"reference": ref, "resolved": local})
        sensitive_families = {"legal-contract-or-privacy", "internal-research-owner-review", "transactional-document", "print-or-transactional", "redirect-or-routing"}
        needs_owner = noindex or special in sensitive_families
        owners = "maintainer + product owner" if needs_owner else "design-system migration"
        records.append({
            "file": rel,
            "route": route,
            "language": locale_for(rel),
            "family": special,
            "sitemap": in_sitemap,
            "indexing": "noindex" if noindex else ("indexable-not-in-sitemap" if not in_sitemap else "sitemap-indexed"),
            "noindex_preservation_review": noindex,
            "title": " ".join(" ".join(parser.title_parts).split()) or None,
            "h1": [" ".join(" ".join(parts).split()) for parts in parser.h1_parts if " ".join(parts).strip()],
            "description": next((m.get("content") for m in parser.metas if m.get("name", "").lower() == "description"), None),
            "canonical": parser.canonicals[0] if parser.canonicals else None,
            "hreflang_count": len(parser.alternates),
            "shared_header": parser.shared_header,
            "shared_footer": parser.shared_footer,
            "legacy_dependencies": direct_legacy,
            "stylesheets": styles,
            "scripts": scripts,
            "bootstrap_data_attributes": dict(parser.bootstrap_data_attrs),
            "bootstrap_like_classes": bs_classes,
            "bootstrap_icon_classes": dict(parser.icons),
            "forms": parser.forms,
            "form_ctas": parser.form_ctas,
            "form_config_urls": form_config_urls,
            "external_dependency_hosts": external_hosts(external_refs + form_config_urls),
            "iframes": parser.iframes,
            "media_elements": len(parser.media),
            "missing_local_styles_or_scripts": missing_local,
            "migration_owner": owners,
            "disposition": "preserve-minimal" if special == "redirect-or-routing" else ("owner-review-before-migration" if needs_owner else "migrate-by-page-family"),
        })

    tracked_routes = {x["route"] for x in records}
    sitemap_untracked = sorted(sitemap - tracked_routes)
    counts = Counter(x["family"] for x in records)
    by_locale = defaultdict(Counter)
    for rec in records:
        c = by_locale[rec["language"]]
        c["files"] += 1
        c["legacy"] += bool(rec["legacy_dependencies"])
        c["noindex"] += rec["indexing"] == "noindex"
        c["shell"] += rec["shared_header"]
        c["sitemap"] += rec["sitemap"]
    legacy_usage = Counter(name for rec in records for name in rec["legacy_dependencies"])
    manifest = {
        "generated_by": ".claude/scripts/audit-site-dependencies.py",
        "branch": subprocess.check_output(["git", "branch", "--show-current"], cwd=ROOT, text=True).strip(),
        "upstream_master": get_upstream_commit(),
        "tracked_html_count": len(records),
        "sitemap_route_count": len(sitemap),
        "sitemap_routes_without_tracked_html": sitemap_untracked,
        "sitemap_noindex_conflicts": [r["file"] for r in records if r["sitemap"] and r["indexing"] == "noindex"],
        "indexable_routes_not_in_sitemap": [r["file"] for r in records if r["indexing"] == "indexable-not-in-sitemap"],
        "noindex_html_count": sum(r["indexing"] == "noindex" for r in records),
        "shared_shell_page_count": sum(r["shared_header"] for r in records),
        "bootstrap_class_page_count": sum(bool(r["bootstrap_like_classes"]) for r in records),
        "bootstrap_data_hook_page_count": sum(bool(r["bootstrap_data_attributes"]) for r in records),
        "owner_review_page_count": sum(r["disposition"] == "owner-review-before-migration" for r in records),
        "family_counts": dict(sorted(counts.items())),
        "locale_counts": {k: dict(v) for k, v in sorted(by_locale.items())},
        "legacy_dependency_page_counts": dict(sorted(legacy_usage.items())),
        "routes": records,
    }
    generated = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    allowlist = json.dumps(legacy_allowlist(records), ensure_ascii=False, indent=2) + "\n"
    if args.check:
        failures = False
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != generated:
            print(f"Stale inventory: regenerate with python3 {Path(__file__).relative_to(ROOT)}")
            failures = True
        else:
            print(f"Inventory is current: {len(records)} HTML files, {len(sitemap)} sitemap routes.")
        if not LEGACY_ALLOWLIST.exists():
            print(f"Missing legacy allowlist: approve the reviewed current set with python3 {Path(__file__).relative_to(ROOT)} --update-legacy-allowlist")
            failures = True
        else:
            try:
                baseline = json.loads(LEGACY_ALLOWLIST.read_text(encoding="utf-8"))
                additions, removals = allowlist_changes(json.loads(allowlist), baseline)
            except (json.JSONDecodeError, AttributeError, TypeError) as error:
                print(f"Invalid legacy allowlist {LEGACY_ALLOWLIST.relative_to(ROOT)}: {error}")
                failures = True
            else:
                if additions:
                    print("Unapproved legacy dependency additions:", json.dumps(additions, ensure_ascii=False))
                    failures = True
                if removals:
                    print("Unrecorded legacy dependency removals:", json.dumps(removals, ensure_ascii=False))
                    failures = True
                if not additions and not removals:
                    print(f"Legacy dependency allowlist is current: {sum(len(deps) for deps in json.loads(allowlist)['routes'].values())} route/dependency pairs.")
        if failures:
            return 1
    elif args.update_legacy_allowlist:
        OUT.write_text(generated, encoding="utf-8")
        LEGACY_ALLOWLIST.write_text(allowlist, encoding="utf-8")
        print(f"Updated {OUT.relative_to(ROOT)} and explicitly approved {LEGACY_ALLOWLIST.relative_to(ROOT)}.")
    else:
        OUT.write_text(generated, encoding="utf-8")
        print(f"Wrote {OUT.relative_to(ROOT)}: {len(records)} HTML files, {len(sitemap)} sitemap routes, {len(sitemap_untracked)} sitemap routes without tracked HTML.")
    print("Legacy direct dependency page counts:", json.dumps(dict(sorted(legacy_usage.items())), sort_keys=True))
    print("Page family counts:", json.dumps(dict(sorted(counts.items())), sort_keys=True))
    return 0


if __name__ == "__main__":
    sys.exit(main())
