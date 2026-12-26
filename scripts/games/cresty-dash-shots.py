#!/usr/bin/env python3
"""Copies Cresty Dash's screenshots, picture pair, homepage print, link-preview card, trailer and poster into the site.

The sources are in the game's own project (private, ~/Vibecoding/dashchristmas by default): the 160x144 emulator
screenshots `build/site/shots/<name>.png` (made by its `tools/video/shots.py`, after `make trailer`), the trailer
`dist/cresty-dash-trailer.mp4`, and the title picture as the image generator drew it, `art/source/title.*`.

    python3 scripts/games/cresty-dash-shots.py [path/to/dashchristmas]

Each screenshot is scaled 4x with nearest-neighbour to 640x576, so every site pixel is a whole game pixel. Only the
shots named in SHOTS are copied, each looked at first. This repo is public and there are children in the game: first names
only, and nothing that says where anyone lives or goes. In the game the Idea Machine can name such a place, so look at
every Idea Machine picture, and at the trailer's, before copying a new one.

Never copy the ROM (*.gbc) or a save file here: the site shows the game, it does not give it out. Needs Pillow.
"""
import collections
import pathlib
import subprocess
import sys

from PIL import Image, ImageChops

SITE = pathlib.Path(__file__).resolve().parents[2]
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path.home() / 'Vibecoding/dashchristmas'
SHOTS_DIR = SRC / 'build/site/shots'
OUT = SITE / 'public/games/cresty-dash'
SHOTS = [
    'color-gold', 'color-lime', 'gift-closed', 'gift-open', 'ideas-reels', 'ideas-result', 'leaderboard', 'letter-any-game',
    'letter-first-one', 'letter-imagine', 'play-ceiling', 'play-crash', 'play-jump', 'play-level-3', 'play-pad', 'play-pickle',
    'play-ring', 'play-sleigh', 'practice-flag', 'title', 'win',
]
SCREEN = (160, 144)


def screen(name: str) -> Image.Image:
    img = Image.open(SHOTS_DIR / f'{name}.png').convert('RGB')
    if img.size != SCREEN:
        raise SystemExit(f'{name}.png: expected a 160x144 screenshot, got {img.size}')
    return img


def save_exact(img: Image.Image, path: pathlib.Path) -> None:
    # A palette PNG is a fraction of the size; keep it only when it reproduces every pixel.
    pal = img.convert('P', palette=Image.ADAPTIVE, colors=256)
    exact = ImageChops.difference(img, pal.convert('RGB')).getbbox() is None
    (pal if exact else img).save(path, optimize=True)


def framed(img: Image.Image, scale: int, size: tuple[int, int]) -> Image.Image:
    """The screen at a whole-number scale on a ground of its own night sky (its top row's commonest colour)."""
    sky = collections.Counter(img.crop((0, 0, img.width, 1)).getdata()).most_common(1)[0][0]
    big = img.resize((img.width * scale, img.height * scale), Image.NEAREST)
    out = Image.new('RGB', size, sky)
    out.paste(big, ((size[0] - big.width) // 2, (size[1] - big.height) // 2))
    return out


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name in SHOTS:
        save_exact(screen(name).resize((640, 576), Image.NEAREST), OUT / f'{name}.png')
    title = screen('title')
    save_exact(framed(title, 3, (960, 480)), SITE / 'public/projects/cresty-dash.png')
    save_exact(framed(title, 4, (1200, 630)), SITE / 'public/og-cresty-dash.png')
    save_exact(title.resize((960, 864), Image.NEAREST), OUT / 'poster.png')

    # The title as the image generator drew it, cut to the screen's 10:9.
    src = Image.open(next(p for p in sorted((SRC / 'art/source').glob('title.*')))).convert('RGB')
    w, h = min(src.width, src.height * 10 // 9), min(src.height, src.width * 9 // 10)
    x, y = (src.width - w) // 2, (src.height - h) // 2
    src.crop((x, y, x + w, y + h)).resize((640, 576), Image.LANCZOS).convert('P', palette=Image.ADAPTIVE, colors=256).save(OUT / 'title-drawn.png', optimize=True)

    dest = OUT / 'trailer.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(SRC / 'dist/cresty-dash-trailer.mp4'), '-c', 'copy', '-map_metadata', '-1',
                    '-movflags', '+faststart', str(dest)], check=True)
    kb = sum(p.stat().st_size for p in OUT.glob('*.png')) // 1024
    print(f'{len(SHOTS)} screenshots and 2 more pictures, {kb} KB; trailer {dest.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
