#!/usr/bin/env python3
"""Audit local HTML links, fragments, and route reachability in the static site."""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict, deque
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "docs/design-system/site-link-audit.json"
INVENTORY = ROOT / "docs/design-system/site-inventory.json"
INTERNAL_HOSTS = {"nubart.eu", "www.nubart.eu"}
SKIP_PREFIXES = ("mailto:", "tel:", "javascript:", "data:", "blob:", "sms:")


def tracked_html() -> list[str]:
    data = subprocess.check_output(["git", "ls-files", "-z", "*.html"], cwd=ROOT)
    return sorted(p for p in data.decode().split("\0") if p)


def sitemap_routes() -> set[str]:
    path = ROOT / "sitemap.xml"
    if not path.exists():
        return set()
    tree = ET.parse(path)
    routes = set()
    for node in tree.iter():
        if node.tag.rsplit("}", 1)[-1] == "loc" and node.text:
            parsed = urlparse(node.text.strip())
            if parsed.hostname and parsed.hostname.lower() not in INTERNAL_HOSTS:
                continue
            routes.add(unquote(parsed.path or "/"))
    return routes


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.refs: list[dict[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key.lower(): (value or "") for key, value in attrs}
        if values.get("id"):
            self.ids.append(values["id"])
        if tag == "a" and values.get("name"):
            self.ids.append(values["name"])
        attr = None
        if tag in {"a", "area", "link"}:
            attr = "href"
        elif tag == "form":
            attr = "action"
        elif tag in {"button", "input"}:
            attr = "formaction"
        ref = values.get(attr or "", "") if attr else ""
        if ref:
            self.refs.append({"tag": tag, "attribute": attr or "", "reference": ref})


def route_for_file(path: str) -> str:
    pure = PurePosixPath(path)
    if pure.name == "index.html":
        return "/" if len(pure.parts) == 1 else "/" + "/".join(pure.parts[:-1]) + "/"
    return "/" + path


def target_path(raw_path: str, source: str) -> str:
    decoded = unquote(raw_path)
    if decoded.startswith("/"):
        joined = decoded.lstrip("/")
    else:
        joined = (PurePosixPath(source).parent / decoded).as_posix()
    normalized = PurePosixPath(joined)
    if normalized.is_absolute() or ".." in normalized.parts:
        return ""
    value = normalized.as_posix()
    if decoded.endswith("/") or not decoded:
        value = (PurePosixPath(value) / "index.html").as_posix() if value != "." else "index.html"
    candidate = ROOT / value
    if candidate.is_dir():
        value = (PurePosixPath(value) / "index.html").as_posix()
    return value


def classify_ref(ref: str, source: str) -> tuple[str, str, str]:
    value = ref.strip()
    if not value or value.startswith(SKIP_PREFIXES) or value.startswith("//"):
        return "skip", "", ""
    parsed = urlparse(value)
    if parsed.scheme and parsed.scheme.lower() not in {"http", "https", "file"}:
        return "skip", "", ""
    if parsed.hostname and parsed.hostname.lower() not in INTERNAL_HOSTS:
        return "external", "", ""
    fragment = unquote(parsed.fragment)
    if not parsed.path and not fragment:
        return "skip", "", ""
    path = source if not parsed.path else target_path(parsed.path, source)
    if not path or path.startswith("cdn-cgi/"):
        return "skip", "", fragment
    return "local", path, fragment


def main() -> int:
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--check", action="store_true", help="fail if the checked-in report is stale")
    args = cli.parse_args()

    files = tracked_html()
    file_set = set(files)
    routes_by_file = {path: route_for_file(path) for path in files}
    files_by_route = {route: path for path, route in routes_by_file.items()}
    sitemap = sitemap_routes()
    ids_by_file: dict[str, set[str]] = {}
    duplicates: list[dict[str, object]] = []
    all_refs: list[dict[str, str]] = []
    parse_errors = []

    for rel in files:
        parser = LinkParser()
        try:
            parser.feed((ROOT / rel).read_text(encoding="utf-8", errors="replace"))
            parser.close()
        except Exception as error:  # retain crawl coverage even for malformed legacy markup
            parse_errors.append({"file": rel, "error": str(error)})
        counts = Counter(parser.ids)
        ids_by_file[rel] = set(parser.ids)
        repeated = sorted(identifier for identifier, count in counts.items() if count > 1)
        if repeated:
            duplicates.append({"file": rel, "duplicate_ids": repeated})
        all_refs.extend({"source": rel, **ref} for ref in parser.refs)

    missing_files: list[dict[str, str]] = []
    broken_fragments: list[dict[str, str]] = []
    internal_edges: dict[str, set[str]] = defaultdict(set)
    by_kind = Counter()
    for ref in all_refs:
        kind, path, fragment = classify_ref(ref["reference"], ref["source"])
        by_kind[kind] += 1
        if kind != "local":
            continue
        source = ref["source"]
        if path not in file_set and not (ROOT / path).exists():
            missing_files.append({**ref, "resolved": path})
            continue
        if path in file_set:
            internal_edges[source].add(path)
            if fragment and fragment not in ids_by_file.get(path, set()):
                broken_fragments.append({**ref, "resolved": path, "fragment": fragment})

    # Measure link graph reachability separately from sitemap inclusion.
    homepage = files_by_route.get("/")

    def reachable_from(seeds: set[str]) -> set[str]:
        reached: set[str] = set()
        queue = deque(seeds)
        while queue:
            current = queue.popleft()
            if current in reached:
                continue
            reached.add(current)
            queue.extend(sorted(internal_edges.get(current, set()) - reached))
        return reached

    sitemap_files = {files_by_route[route] for route in sitemap if route in files_by_route}
    reachable_home = reachable_from({homepage} if homepage else set())
    reachable_sitemap = reachable_from(sitemap_files)
    inbound = Counter(target for source, targets in internal_edges.items() for target in targets if source != target)
    tracked_not_sitemap = sorted(file_set - sitemap_files)
    sitemap_untracked = sorted(sitemap - set(files_by_route))
    unlisted_linked_from_sitemap = sorted({target for source in sitemap_files for target in internal_edges.get(source, set()) if target not in sitemap_files})
    unlisted_reachable_from_sitemap = sorted((reachable_sitemap - sitemap_files) & file_set)
    no_inbound = sorted(path for path in files if not inbound[path])
    records = {
        "generated_by": ".claude/scripts/audit-site-links.py",
        "tracked_html_count": len(files),
        "sitemap_route_count": len(sitemap),
        "references": len(all_refs),
        "reference_kinds": dict(sorted(by_kind.items())),
        "missing_local_targets": sorted(missing_files, key=lambda x: (x["source"], x["reference"])),
        "broken_local_fragments": sorted(broken_fragments, key=lambda x: (x["source"], x["reference"])),
        "duplicate_ids": duplicates,
        "sitemap_routes_without_tracked_html": sitemap_untracked,
        "tracked_html_not_in_sitemap": tracked_not_sitemap,
        "tracked_html_not_reachable_from_homepage": sorted(file_set - reachable_home),
        "tracked_html_without_inbound_internal_links": no_inbound,
        "unlisted_pages_linked_from_sitemap_routes": unlisted_linked_from_sitemap,
        "unlisted_pages_reachable_from_sitemap_routes": unlisted_reachable_from_sitemap,
        "parse_errors": parse_errors,
        "scope_note": "Scans tracked HTML anchors, areas, links, and form actions. External destinations are not fetched; JavaScript-generated navigation, redirects, server rewrites, access controls, and deployed edge behavior require separate runtime/owner checks.",
    }
    generated = json.dumps(records, ensure_ascii=False, indent=2) + "\n"
    if args.check:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != generated:
            print(f"Stale link audit: regenerate with python3 {Path(__file__).relative_to(ROOT)}")
            return 1
        print(f"Link audit is current: {len(files)} tracked HTML files, {len(all_refs)} references.")
    else:
        OUT.write_text(generated, encoding="utf-8")
        print(f"Wrote {OUT.relative_to(ROOT)}: {len(files)} HTML files, {len(all_refs)} references.")
    print(f"Missing targets: {len(missing_files)}; broken fragments: {len(broken_fragments)}; duplicate-ID pages: {len(duplicates)}; sitemap routes without HTML: {len(sitemap_untracked)}; HTML with no inbound internal link: {len(no_inbound)}; unlisted pages linked from sitemap: {len(unlisted_linked_from_sitemap)}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
