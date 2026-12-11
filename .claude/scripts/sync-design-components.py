#!/usr/bin/env python3
"""Check or refresh the marked Nubart header/footer on allowlisted pages only."""

import argparse
from html import escape
import json
from pathlib import Path, PurePosixPath
from posixpath import relpath
import re

REPO = Path(__file__).resolve().parents[2]
DESIGN = REPO / 'docs/design-system'
BLOCKS = ('header', 'footer')


def inside(text, block):
    start = f'<!-- nubart:{block}:start -->'
    end = f'<!-- nubart:{block}:end -->'
    if text.count(start) != 1 or text.count(end) != 1:
        raise ValueError(f'expected one pair of {block} markers')
    a = text.index(start)
    b = text.index(end)
    if b < a + len(start):
        raise ValueError(f'malformed {block} markers')
    return a, a + len(start), b, b + len(end)


def render(page, settings, text):
    language = settings['language']
    variant = settings['header_variant']
    if not re.fullmatch(r'[a-z]{2}(?:-[a-z]{2})?', language) or variant not in {'hero', 'inner', 'blog'}:
        raise ValueError('unsupported language or header variant')
    header_start, content, end, _ = inside(text, 'header')
    if variant == 'hero' and '<span class="nb-scroll-marker" aria-hidden="true"></span>' not in text[:header_start]:
        raise ValueError('hero headers require an nb-scroll-marker before the shared header')
    before, _, _, after = inside(text[content:end], 'mobile-items')
    source = text[content:end]
    # Keep page-specific mobile navigation verbatim within its nested slot.
    mobile = source[source.rfind('\n', 0, before) + 1:after]
    root = relpath('.', str(PurePosixPath(page).parent)) + '/'
    values = {
        'root': root,
        'header_open': ('<header id="header" class="fixed-top header-inner-pages">\n<div class="nb-site-header nb-site-header--inner">'
                        if variant == 'blog' else '<header class="nb-site-header' + (' nb-site-header--inner' if variant == 'inner' else '') + '">'),
        'header_close': '</div>\n</header>' if variant == 'blog' else '</header>',
        'contact_label': escape(settings['contact_label']),
        'terms_path': escape(settings['terms_path'], quote=True),
        'terms_label': escape(settings['terms_label']),
        'twitter_url': escape(settings.get('twitter_url', 'https://twitter.com/nubartEN'), quote=True),
        'newsletter_url': escape(settings.get('newsletter_url', 'https://share.hsforms.com/1wMbMX3CMSdCDzitqTHmXiA1g33q'), quote=True),
        'current_guide': ' aria-current="page"' if settings['product'] == 'guide' else '',
        'current_live': ' aria-current="page"' if settings['product'] == 'live' else '',
        'current_motion': ' aria-current="page"' if settings['product'] == 'motion' else '',
        'current_game': ' aria-current="page"' if settings['product'] == 'game' else '',
        'current_home': ' aria-current="page"' if settings['product'] == 'home' else '',
        'current_sync': ' aria-current="page"' if settings['product'] == 'sync' else '',
        'footer_note': f"<br><small>{escape(settings['footer_note'])}</small>" if settings.get('footer_note') else '',
        'current_translate': ' aria-current="page"' if settings['product'] == 'translate' else '',
        'current_contact': ' aria-current="page"' if settings['product'] == 'contact' else '',
        'current_about': ' aria-current="page"' if settings['product'] == 'about' else '',
        'current_blog': ' aria-current="page"' if settings['product'] == 'blog' else '',
        'mobile_items': mobile,
    }
    for block in BLOCKS:
        _, a, b, _ = inside(text, block)
        template = (DESIGN / 'partials' / language / f'{block}.html.inc').read_text()
        if 'unused' in (settings['terms_path'], settings['terms_label']):
            template = ''.join(line for line in template.splitlines(True) if '{{terms_path}}' not in line)
        markup = re.sub(r'\{\{([a-z_]+)\}\}', lambda match: values[match[1]], template)
        if '{{' in markup or '}}' in markup:
            raise ValueError(f'unresolved {block} template variable')
        text = text[:a] + '\n' + markup.rstrip('\n') + '\n' + text[b:]
    return text


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--check', action='store_true', help='report drift without writing')
    mode.add_argument('--write', action='store_true', help='refresh only named pages')
    parser.add_argument('pages', nargs='*', metavar='repo-relative-page')
    args = parser.parse_args()
    allowed = json.loads((DESIGN / 'component-pages.json').read_text())
    if args.write and not args.pages:
        parser.error('--write requires explicit page paths')
    updates = []
    for page in dict.fromkeys(args.pages or allowed):
        if page not in allowed:
            parser.error(f'{page} is not opted in')
        path = (REPO / page).resolve()
        if not path.is_relative_to(REPO) or path.suffix != '.html':
            parser.error(f'invalid page path: {page}')
        try:
            # Read bytes to avoid normalizing line endings outside the markers.
            before = path.read_bytes().decode('utf-8')
            after = render(page, allowed[page], before)
        except (OSError, ValueError, KeyError) as err:
            parser.error(f'{page}: {err}')
        if before != after:
            updates.append((page, path, after))
    for page, path, after in updates:
        if args.write:
            path.write_bytes(after.encode('utf-8'))
        print(f'{"Updated" if args.write else "Drift"}: {page}')
    if not updates:
        print('Shared headers and footers are in sync.')
    return 1 if args.check and updates else 0


if __name__ == '__main__':
    raise SystemExit(main())
