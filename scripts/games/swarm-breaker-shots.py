#!/usr/bin/env python3
"""Copies Swarm Breaker's screenshots, drawn pictures, homepage print, link-preview card, trailer and poster into the site.

The sources are in the game's own project (private): the 160x144 emulator screenshots `build/site/shots/<name>.png` and the
generated pictures `build/site/drawn/<name>.png` (its `tools/video/shots.py`), and `dist/swarm-breaker-trailer.mp4`.

    python3 scripts/games/swarm-breaker-shots.py [path/to/the/game]

Each screenshot is scaled 4x with nearest-neighbour to 640x576, so every site pixel is a whole game pixel. This repo is public
and there are children in the game: first names only, no ages, nothing about where anyone lives or goes, and the drawn
characters only, never the family photo they came from. Never copy the ROM (*.gbc) or a save here. Needs Pillow.
"""
import pathlib
import subprocess
import sys

from PIL import Image, ImageChops

SITE = pathlib.Path(__file__).resolve().parents[2]
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path.home() / 'Vibecoding/towerdefense-gbc'
OUT = SITE / 'public/games/swarm-breaker'
SHOTS = [
    'atlas', 'briefing', 'broodmother', 'build', 'path', 'result', 'storm-2', 'swarm', 'title', 'towers', 'victory',
    *(f'intro-{n}' for n in ('planet', 'cockpit', 'wes', 'carrie', 'jeffrey', 'harrison', 'daisy', 'daisy-alert', 'hive', 'button', 'hero')),
    *(f'{k}-{n}' for k in ('map', 'scene') for n in range(1, 11)), 'scene-boss', 'scene-defeat', 'scene-survival',
]
DRAWN = ['intro2', 'intro3']


def screen(name: str) -> Image.Image:
    img = Image.open(SRC / 'build/site/shots' / f'{name}.png').convert('RGB')
    if img.size != (160, 144):
        raise SystemExit(f'{name}.png: expected a 160x144 screenshot, got {img.size}')
    return img


def save_exact(img: Image.Image, path: pathlib.Path) -> None:
    # A palette PNG is a fraction of the size; keep it only when it reproduces every pixel (the big pictures have too many colours).
    pal = img.convert('P', palette=Image.ADAPTIVE, colors=256)
    exact = ImageChops.difference(img, pal.convert('RGB')).getbbox() is None
    (pal if exact else img).save(path, optimize=True)


def framed(img: Image.Image, scale: int, size: tuple[int, int]) -> Image.Image:
    big = img.resize((img.width * scale, img.height * scale), Image.NEAREST)
    out = Image.new('RGB', size, (16, 8, 40))
    out.paste(big, ((size[0] - big.width) // 2, (size[1] - big.height) // 2))
    return out


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name in SHOTS:
        save_exact(screen(name).resize((640, 576), Image.NEAREST), OUT / f'{name}.png')
    for name in DRAWN:
        Image.open(SRC / 'build/site/drawn' / f'{name}.png').convert('P', palette=Image.ADAPTIVE, colors=256).save(OUT / f'drawn-{name}.png', optimize=True)
    title = screen('title')
    save_exact(framed(title, 3, (960, 480)), SITE / 'public/projects/swarm-breaker.png')
    save_exact(framed(title, 4, (1200, 630)), SITE / 'public/og-swarm-breaker.png')
    save_exact(title.resize((960, 864), Image.NEAREST), OUT / 'poster.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(SRC / 'dist/swarm-breaker-trailer.mp4'), '-c', 'copy', '-map_metadata', '-1',
                    '-movflags', '+faststart', str(OUT / 'trailer.mp4')], check=True)
    print(len(SHOTS), 'screenshots,', sum(p.stat().st_size for p in OUT.glob('*.png')) // 1024, 'KB; trailer', (OUT / 'trailer.mp4').stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
