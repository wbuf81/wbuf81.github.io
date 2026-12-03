#!/usr/bin/env python3
"""Copies Fridays with Dad's screenshots, homepage print, link-preview card, trailer and its poster into the site.

The page shows the Game Boy Color game only (Wes, 2 Dec 2026: "always have this page show the gameboy color and only
reference gameboy color pelase"). The sources are the Color game's own 160x144 emulator screenshots, written for the
site into the game project's build folder (a private repo, ~/Vibecoding/MarshLandingGameboy by default):
`build/site/shots-gbc/<name>.png`, described one by one in that folder's README.txt. (`build/site/shots/` holds another
version's pictures: never use them here.) Each is scaled 4x with nearest-neighbour to 640x576, so every site pixel is a
whole game pixel, and checked to be pixel-exact.

    python3 scripts/games/fridays-with-dad-shots.py [path/to/MarshLandingGameboy/build/site]

Only the shots named in SHOTS are copied: each was looked at before it went on the page (no surnames, nothing that
says or shows where anyone lives). Add one here only after looking at it.

The homepage print (960x480) and the link-preview card (1200x630) are the title screen at a whole-number scale (3x and
4x), centred on a ground of the title's own blue, never stretched.

The trailer (`trailer/fridays_hype_60.mp4`, 960x864 with sound, cut from the Color's screen) is copied when a real file
is there, unchanged apart from moving its index to the front so it starts playing at once (ffmpeg -c copy -movflags
+faststart; a plain copy without ffmpeg). Its poster is `trailer/poster.png` when there is one, else the title screen
at 6x (960x864). Run the script again when a new cut arrives, and check the page's caption still gives its length.

Marsh Landing, hole by hole: `holes-gbc/` (made by `tools/site/holes.py` in the game repo, which documents them) holds
`hole-01.png` .. `hole-18.png` (the OpenStreetMap outline at 1.5 px to the yard beside the Color art at 2x, bottom-aligned,
transparent ground) and hole 3's three steps `stage-1-map.png`, `stage-2-grid.png`, `stage-3-color.png` (512 wide, the
art's own frame). They are copied unchanged to `holes/` after checking their sizes against that folder's `holes.json`
and that every Color panel is whole game pixels at 2x. Only our own drawings of OpenStreetMap data and the game's art
go on the site: never a satellite, BlueGolf or flyover picture. The page credits OpenStreetMap.

Never copy the ROM (*.gbc, *.gba) or a save file here: the site shows the game, it does not give it out. Needs Pillow.
"""
import collections
import json
import pathlib
import shutil
import subprocess
import sys

from PIL import Image, ImageChops

SITE = pathlib.Path(__file__).resolve().parents[2]
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path.home() / 'Vibecoding/MarshLandingGameboy/build/site'
SHOTS_DIR = SRC / 'shots-gbc'
OUT = SITE / 'public/games/fridays-with-dad'

# The page's pictures, named as in the source folder.
SHOTS = [
    'cel-ace',
    'course-marsh',
    'course-pebble',
    'course-rcd',
    'course-sawgrass',
    'ending-marsh-1',
    'ending-marsh-2',
    'ending-marsh-3',
    'ending-marsh-4',
    'ending-pebble-3',
    'ending-pebble-4',
    'ending-pebble-5',
    'ending-pebble-picture',
    'ending-rcd-3',
    'ending-rcd-4',
    'ending-rcd-picture',
    'ending-sawgrass-3',
    'ending-sawgrass-4',
    'ending-sawgrass-5',
    'ending-sawgrass-6',
    'era-1970s',
    'era-40s',
    'era-50s',
    'era-today',
    'flight',
    'golfer-wes',
    'green',
    'hat',
    'hole-card-marsh',
    'hole-card-sawgrass-17',
    'memories',
    'memory-card',
    'memory-card-typed',
    'mom-greeting',
    'mom-offer',
    'partner',
    'play-marsh',
    'play-pebble-7',
    'play-rcd',
    'play-sawgrass-17',
    'records',
    'round-length',
    'scorecard',
    'summary',
    'swing',
    'title',
    'trophy-case',
]
SCREEN = (160, 144)
SCALE = 4
# Marsh Landing, hole by hole (the game's tools/site/holes.py).
HOLES_DIR = SRC / 'holes-gbc'
HOLES_OUT = OUT / 'holes'
STAGES = ['stage-1-map', 'stage-2-grid', 'stage-3-color']
STAGE_HOLE = 3
# A file this small is a placeholder, not a cut of the trailer.
MIN_TRAILER = 100_000


def screen(name: str) -> Image.Image:
    src = Image.open(SHOTS_DIR / f'{name}.png').convert('RGB')
    if src.size != SCREEN:
        raise SystemExit(f'{name}.png: expected a 160x144 Game Boy Color screenshot, got {src.size[0]}x{src.size[1]}')
    return src


def save_exact(img: Image.Image, path: pathlib.Path) -> None:
    # A palette PNG is a fraction of the size; keep it only when it reproduces every pixel.
    pal = img.convert('P', palette=Image.ADAPTIVE, colors=256)
    exact = ImageChops.difference(img, pal.convert('RGB')).getbbox() is None
    (pal if exact else img).save(path, optimize=True)


def ground(img: Image.Image) -> tuple[int, int, int]:
    """The title's own blue: its most common clearly blue colour."""
    blues = [c for c in img.getdata() if c[2] > c[0] + 40 and c[2] > c[1] + 20]
    if not blues:
        raise SystemExit('title.png: no blue to make the ground from')
    return collections.Counter(blues).most_common(1)[0][0]


def framed(img: Image.Image, scale: int, size: tuple[int, int]) -> Image.Image:
    big = img.resize((img.width * scale, img.height * scale), Image.NEAREST)
    out = Image.new('RGB', size, ground(img))
    out.paste(big, ((size[0] - big.width) // 2, (size[1] - big.height) // 2))
    return out


def whole_pixels_2x(img: Image.Image, name: str) -> None:
    """The Color art at 2x nearest-neighbour: every 2x2 block one colour."""
    half = img.resize((img.width // 2, img.height // 2), Image.NEAREST)
    if ImageChops.difference(img, half.resize(img.size, Image.NEAREST)).getbbox() is not None:
        raise SystemExit(f'{name}: the Game Boy Color panel is not whole game pixels at 2x')


def holes() -> None:
    meta = json.loads((HOLES_DIR / 'holes.json').read_text())
    info = {h['hole']: h for h in meta['holes']}
    if sorted(info) != list(range(1, 19)):
        raise SystemExit('holes.json: expected holes 1 to 18')
    art_w = 512
    HOLES_OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for n, h in sorted(info.items()):
        name = f'hole-{n:02d}.png'
        img = Image.open(HOLES_DIR / name)
        if img.size != (h['width'], h['height']) or img.mode != 'RGBA':
            raise SystemExit(f'{name}: expected an RGBA {h["width"]}x{h["height"]} picture, got {img.mode} {img.size}')
        whole_pixels_2x(img.convert('RGB').crop((img.width - art_w, 0, img.width, img.height)), name)
        shutil.copyfile(HOLES_DIR / name, HOLES_OUT / name)
        total += (HOLES_OUT / name).stat().st_size
    size = (art_w, info[STAGE_HOLE]['height'])
    for stage in STAGES:
        name = f'{stage}.png'
        img = Image.open(HOLES_DIR / name)
        if img.size != size:
            raise SystemExit(f'{name}: expected {size[0]}x{size[1]} (hole {STAGE_HOLE}), got {img.size[0]}x{img.size[1]}')
        if stage != 'stage-1-map':
            whole_pixels_2x(img.convert('RGB'), name)
        shutil.copyfile(HOLES_DIR / name, HOLES_OUT / name)
        total += (HOLES_OUT / name).stat().st_size
    print(f'18 holes and {len(STAGES)} steps, {total // 1024} KB, in {HOLES_OUT.relative_to(SITE)}')


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for name in SHOTS:
        path = OUT / f'{name}.png'
        img = screen(name)
        save_exact(img.resize((img.width * SCALE, img.height * SCALE), Image.NEAREST), path)
        total += path.stat().st_size
    print(f'{len(SHOTS)} screenshots, {total // 1024} KB, in {OUT.relative_to(SITE)}')

    title = screen('title')
    save_exact(framed(title, 3, (960, 480)), SITE / 'public/projects/fridays-with-dad.png')
    save_exact(framed(title, 4, (1200, 630)), SITE / 'public/og-fridays-with-dad.png')
    print('public/projects/fridays-with-dad.png and public/og-fridays-with-dad.png written')

    holes()

    poster_src = SRC / 'trailer/poster.png'
    poster = OUT / 'poster.png'
    if poster_src.exists():
        shutil.copyfile(poster_src, poster)
        print(f'{poster.relative_to(SITE)} copied from the trailer folder')
    else:
        save_exact(title.resize((960, 864), Image.NEAREST), poster)
        print(f'{poster.relative_to(SITE)} written from the title screen at 6x')

    trailer = SRC / 'trailer/fridays_hype_60.mp4'
    dest = OUT / 'trailer.mp4'
    if not trailer.exists() or trailer.stat().st_size < MIN_TRAILER:
        print(f'no trailer yet ({trailer}); run this again when it is there')
        return
    if shutil.which('ffmpeg'):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(trailer), '-c', 'copy', '-movflags', '+faststart', str(dest)], check=True)
    else:
        shutil.copyfile(trailer, dest)
    print(f'{dest.relative_to(SITE)} written, {dest.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
