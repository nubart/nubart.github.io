#!/usr/bin/env python3
"""Import the supplied Nubart logo and favicon SVGs; rebuild legacy asset URLs.

Run from the repository root with the two original ZIP paths. Requires
rsvg-convert and ImageMagick. The existing product SVG outlines are retained;
only their colors and derived bitmap exports are updated. No deployment step uses this script.
"""
import re
import subprocess as sp
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree as ET
from zipfile import ZipFile

SVG = 'http://www.w3.org/2000/svg'
COLORS = {'white': '#ffffff', 'black': '#000000', 'teal': '#6dc7b9'}
BRAND = Path('assets/img/brand')
PRODUCT = Path('assets/img/logos')
DARK = '#065f63'
LIGHT = '#076e72'


def write(path, data):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data.encode() if isinstance(data, str) else data)


def call(*args, data=None):
    return sp.run(args, input=data, stdout=sp.PIPE, check=True).stdout


def bitmap(source, target, width=None, height=None, background='none'):
    """Fit artwork without stretching it; optional opaque canvas for platform tiles."""
    target = Path(target)
    if width and height:
        png = call('rsvg-convert', '--keep-aspect-ratio', '-w', str(width), '-h', str(height), str(source))
        call('magick', 'png:-', '-background', background, '-gravity', 'center', '-extent', f'{width}x{height}',
             *(('-alpha', 'remove', '-alpha', 'off') if background != 'none' else ()), '-strip', str(target), data=png)
    else:
        png = call('rsvg-convert', '-w', str(width or 720), str(source))
        call('magick', 'png:-', '-strip', str(target), data=png)


def old_bitmap(source, target, background='none'):
    width, height = map(int, call('magick', 'identify', '-ping', '-format', '%w %h', str(target)).split())
    bitmap(source, target, width, height, background)


def render_team_avatar():
    # Leave enough space for the mark to sit inside the circular byline crop.
    mark = call('rsvg-convert', '-w', '205', str(BRAND / 'nubart-icon-teal.svg'))
    square = call('magick', 'png:-', '-background', DARK, '-gravity', 'center', '-extent', '325x325',
                  '-alpha', 'remove', '-alpha', 'off', '-strip', 'png:-', data=mark)
    for extension in ('webp', 'jpg'):
        call('magick', 'png:-', f'assets/img/team/nubart-profile.{extension}', data=square)


def tint_product(svg, color):
    # Match only the previous and current mint fills, never the path data or geometry.
    result, count = re.subn(rb'#(?:6bcaba|6dc7b9)(?![\da-f])', color.encode(), svg, flags=re.I)
    if not count:
        raise ValueError('Expected a Nubart product SVG with a mint fill')
    return result


def main(logos, favicons):
    with ZipFile(logos) as archive:
        for name in ('Horizontal', 'Vertical', 'Icon', 'Powered By'):
            for color in COLORS:
                target = BRAND / f'nubart-{name.lower().replace(" ","-")}-{color}.svg'
                write(target, archive.read(f'Logos Digital/Logo {name} {color.title()}.svg'))

    with ZipFile(favicons) as archive:
        # Use only the supplied vector's geometry, never the favicon ZIP's raster exports.
        original = ET.fromstring(archive.read('Favicons/safari-pinned-tab.svg'))
    group = original.find(f'{{{SVG}}}g')
    assert len(group) == 1
    geometry = f'<g transform="{group.attrib["transform"]}"><path d="{group[0].attrib["d"]}"/></g>'
    vector = f'<svg xmlns="{SVG}" viewBox="0 0 512 512">\n'
    write('safari-pinned-tab.svg', vector + f'<g fill="#000">{geometry}</g>\n</svg>\n')
    write('assets/img/safari-pinned-tab.svg', Path('safari-pinned-tab.svg').read_bytes())
    write('favicon.svg', vector + f'<title>Nubart</title>\n<style>svg{{fill:{LIGHT}}}'
          f'@media(prefers-color-scheme:dark){{svg{{fill:{COLORS["teal"]}}}}}</style>\n{geometry}\n</svg>\n')
    write(BRAND / 'nubart-app-icon.svg', vector + f'<title>Nubart</title>\n<rect width="512" height="512" fill="{DARK}"/>'
          f'<g fill="#fff" transform="translate(72 72) scale(.71875)">{geometry}</g>\n</svg>\n')

    with TemporaryDirectory(prefix='nubart-brand-render-') as d:
        temp = Path(d)
        tab = temp / 'tab.svg'
        write(tab, vector + f'<g fill="{LIGHT}">{geometry}</g>\n</svg>')
        for size in (16, 32):
            bitmap(tab, f'favicon-{size}x{size}.png', size, size)
            for folder in ('assets/img', 'assets/img/favicon-tools'):
                write(f'{folder}/favicon-{size}x{size}.png', Path(f'favicon-{size}x{size}.png').read_bytes())
        bitmap(tab, temp / 'tab48.png', 48, 48)
        call('magick', 'favicon-16x16.png', 'favicon-32x32.png', str(temp / 'tab48.png'), 'favicon.ico')
        for path in ('assets/img/favicon.ico', 'assets/img/favicon-tools/favicon.ico'):
            write(path, Path('favicon.ico').read_bytes())
        for folder in ('', 'assets/img/'):
            old_bitmap(tab, folder + 'favicon.webp')
        tile = BRAND / 'nubart-app-icon.svg'
        for name, size in [('apple-touch-icon.png',180),('assets/img/apple-touch-icon.png',180),('android-chrome-192x192.png',192),('android-chrome-512x512.png',512),('mstile-150x150.png',150),('img/favicon.png',64)]:
            bitmap(tile, name, size, size, DARK)

        products = {}
        for name in ('GUIDE', 'LIVE', 'MOTION', 'TRANSLATE', 'GAME', 'SYNC'):
            for color in ('teal','white'):
                mark = PRODUCT / f'logo-nubart-{name.lower()}-{color}.svg'
                if color == 'teal':
                    write(mark, tint_product(mark.read_bytes(), COLORS['teal']))
                if mark.with_suffix('.png').exists():
                    old_bitmap(mark, mark.with_suffix('.png'))
            products[name] = PRODUCT / f'logo-nubart-{name.lower()}-teal.svg'

        white, black = (BRAND / f'nubart-horizontal-{color}.svg' for color in ('white', 'black'))
        vert = BRAND / 'nubart-vertical-black.svg'
        for target in ('assets/img/logo.svg', 'assets/img/logos/logo.svg'):
            write(target, white.read_bytes())
        for target in ('assets/img/nubart-logo-horizontal-black.svg','img/customers/nubart-logo-black.svg'):
            write(target, black.read_bytes())
        write('assets/img/logos/logo-vertical-teal.svg', (BRAND / 'nubart-vertical-teal.svg').read_bytes())
        for target in ('assets/img/logo.png','assets/img/logo.webp','assets/img/logos/logo.png','assets/img/logos/logo.webp','img/logo.png','img/logo-big.png','img/logo-nubart-white.png'):
            old_bitmap(white, target)
        for target in ('assets/img/logo-nubart.png','assets/img/logo-nubart.webp','img/logo-nubart.png'):
            old_bitmap(vert, target)
        for target in ('assets/img/nubart-logo-horizontal-black.webp','img/logo-nubart-hor-negro-200x.png','img/customers/logo-nubart-billing.png'):
            old_bitmap(black, target)
        old_bitmap(BRAND / 'nubart-horizontal-teal.svg','img/customers/logo-nubart-horizontal-teal.png','#ffffff')
        old_bitmap(BRAND / 'nubart-vertical-teal.svg','assets/img/logos/logo-vertical-teal.png')
        render_team_avatar()
        for name, target in [('GUIDE','img/customers/logo-nubart-guide.png'),('LIVE','img/customers/logo-nubart-live.png'),('MOTION','img/customers/logo-nubart-motion-teal.png'),('TRANSLATE','img/customers/logo-nubart-translate.png'),('TRANSLATE','assets/img/guide-insterted/logo-translate-form.png')]:
            old_bitmap(products[name], target)

        # Keep square social/metadata files, using the original LIVE lockup in black on white.
        live = temp / 'live.svg'
        write(live, tint_product(products['LIVE'].read_bytes(), COLORS['black']))
        lockup_image = call('rsvg-convert', '-w', '660', str(live))
        for target in ('assets/img/live/nubart-live-logo.png', 'assets/img/live/nubart-live-logo.webp'):
            call('magick', 'png:-', '-background', '#ffffff', '-gravity', 'center', '-extent', '800x800',
                 '-alpha', 'remove', '-alpha', 'off', '-strip', target, data=lockup_image)


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('Usage: import-nubart-brand.py LOGOS.zip FAVICONS.zip')
    main(*sys.argv[1:])
