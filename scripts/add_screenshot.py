"""Converts a game screenshot into the webp file a news-carousel slide uses.

    python scripts/add_screenshot.py <image> <name>

Writes src/assets/img/home/<name>.webp (at most 1600 px wide). Then, in SLIDES in src/app.js, give the slide
img: '<name>' (and drop pending: true when it replaces a pending slide), or add a new entry with its strings
(slide.<key>.tag / .title / .text in both languages). Needs Pillow.
"""
import sys
from pathlib import Path

from PIL import Image

OUT = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'img' / 'home'


def save(im, width, path):
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, quality=82, method=6)
    print(f'{path.name}: {im.width}x{im.height}')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    image = Image.open(sys.argv[1]).convert('RGB')
    save(image, 1600, OUT / f'{sys.argv[2]}.webp')
