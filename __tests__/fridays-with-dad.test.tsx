import fs from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import FridaysPage, { metadata } from '@/app/games/fridays-with-dad/page';
import { GAMES, LATEST, homeProjects, filterItems, highlights } from '@/lib/projects';

jest.mock('next/navigation', () => ({ usePathname: () => '/games/fridays-with-dad' }));

/*
 * Fridays with Dad was a Christmas present for Wes's dad: the page was live but unlinked until Christmas Day 2026, when
 * Wes published it (CLAUDE.md › Fridays with Dad). These tests hold the page to the CON AIR page's rules and check its
 * place on the homepage. It shows and names the Game Boy Color game only (Wes, 2 Dec 2026: "always have this page show
 * the gameboy color and only reference gameboy color pelase").
 */

const ROOT = process.cwd();
const SLUG = 'fridays-with-dad';
const ENTRY = GAMES.find((g) => g.key === 'fridays')!;
const inPublic = (p: string) => fs.existsSync(path.join(ROOT, 'public', p.split('?')[0]));

test('one h1, the game’s name', () => {
  render(<FridaysPage />);
  const h1s = screen.getAllByRole('heading', { level: 1 });
  expect(h1s).toHaveLength(1);
  expect(h1s[0]).toHaveTextContent('Fridays with Dad');
});

test('the trailer has controls and its sound, and never plays by itself', () => {
  const { container } = render(<FridaysPage />);
  const videos = container.querySelectorAll('video');
  expect(videos).toHaveLength(1);
  const video = videos[0];
  expect(video).toHaveAttribute('controls');
  expect(video).toHaveAttribute('poster', `/games/${SLUG}/poster.png`);
  // Cut from the Game Boy Color's screen: 10:9.
  expect(video).toHaveAttribute('width', '960');
  expect(video).toHaveAttribute('height', '864');
  expect(video.closest('.print')).toHaveClass('gm-trailer', 'gbc');
  expect(video).toHaveAttribute('aria-label', 'Fridays with Dad trailer');
  expect(video.querySelector('source')).toHaveAttribute('src', `/games/${SLUG}/trailer.mp4`);
  expect(video.querySelector('source')).toHaveAttribute('type', 'video/mp4');
  expect(video).not.toHaveAttribute('autoplay');
  expect(video).not.toHaveAttribute('muted');
  expect(video.autoplay).toBe(false);
  expect(video.muted).toBe(false);
});

// The trailer arrives after the page; scripts/games/fridays-with-dad-shots.py copies it in when it exists.
test('the trailer file is there', () => {
  expect(inPublic(`/games/${SLUG}/trailer.mp4`)).toBe(true);
});

// A PNG's own size, from its header.
const pngSize = (src: string) => {
  const b = fs.readFileSync(path.join(ROOT, 'public', src));
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
};

test('the page has 47 prints, 3 steps and 18 holes', () => {
  const { container } = render(<FridaysPage />);
  expect(container.querySelectorAll('main img')).toHaveLength(47 + 3 + 18);
});

test('every screenshot is the Game Boy Color’s screen at 4x, lazy, described, not a link, and its file exists', () => {
  const { container } = render(<FridaysPage />);
  const imgs = Array.from(container.querySelectorAll('main img')).filter((i) => !i.getAttribute('src')!.includes('/holes/'));
  expect(imgs.length).toBe(47);
  for (const img of imgs) {
    const src = img.getAttribute('src')!;
    expect(src).toMatch(new RegExp(`^/games/${SLUG}/[a-z0-9-]+\\.png$`));
    // 160x144 at 4x, a 10:9 print.
    expect(img).toHaveAttribute('width', '640');
    expect(img).toHaveAttribute('height', '576');
    expect(img).toHaveClass('ph', 'shot', 'gbc');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img.getAttribute('alt')).toBeTruthy();
    expect(img.closest('a')).toBeNull();
    expect(inPublic(src)).toBe(true);
  }
  const poster = container.querySelector('video')!.getAttribute('poster')!;
  expect(inPublic(poster)).toBe(true);
});

test('the copy, the metadata and the homepage entry name the Game Boy Color only', () => {
  const { container } = render(<FridaysPage />);
  const main = container.querySelector('main')!;
  const words = [
    main.textContent,
    Array.from(main.querySelectorAll('[alt], [aria-label]')).map((e) => `${e.getAttribute('alt') ?? ''} ${e.getAttribute('aria-label') ?? ''}`).join(' '),
    JSON.stringify(metadata),
    JSON.stringify(ENTRY),
  ];
  for (const w of words) {
    expect(w).not.toMatch(/advance|\bgba\b|\.gba/i);
    expect(w).not.toMatch(/mgba|libtonc|arm gnu/i);
  }
  expect(main.textContent).toMatch(/Game Boy Color/);
});

// Wes, 2 Dec 2026: "can you update the trailer and the page to show the secret endings at each course ?"
test('the four endings: a group per course, each with its own pictures, none shown twice', () => {
  const { container } = render(<FridaysPage />);
  const section = screen.getByRole('heading', { level: 2, name: 'Four endings' }).closest('section')!;
  const groups = Array.from(section.querySelectorAll('.gm-ending'));
  expect(groups.map((g) => g.querySelector('h3')!.textContent)).toEqual(['Marsh Landing', 'Royal County Down', 'TPC Sawgrass', 'Pebble Beach']);
  const ids = ['marsh', 'rcd', 'sawgrass', 'pebble'];
  groups.forEach((g, i) => {
    const srcs = Array.from(g.querySelectorAll('img')).map((img) => img.getAttribute('src')!);
    expect(srcs.length).toBeGreaterThanOrEqual(3);
    for (const src of srcs) expect(path.basename(src)).toMatch(new RegExp(`^ending-${ids[i]}-`));
  });
  const all = Array.from(container.querySelectorAll('main img')).map((img) => img.getAttribute('src'));
  const endings = all.filter((src) => /\/ending-/.test(src!));
  expect(new Set(endings).size).toBe(endings.length);
  expect(all).not.toContain(`/games/${SLUG}/ending-sunset.png`);
});

// The page itself, not the shared footer, whose Connect column links Wes's GitHub profile on every page.
test('nothing on the page points at the web games, a ROM, a save or the code', () => {
  const { container } = render(<FridaysPage />);
  const urls = Array.from(container.querySelectorAll('main [href], main [src], main [poster]')).flatMap((el) =>
    ['href', 'src', 'poster'].map((a) => el.getAttribute(a)).filter((u): u is string => !!u),
  );
  expect(urls.length).toBeGreaterThan(0);
  for (const el of Array.from(container.querySelectorAll('[href]'))) {
    expect(el.getAttribute('href')).not.toMatch(/^\/(conair|arcade|marbles|walletroyale|welldone|fivepointtwo|forenite-web)(\/|$|-)/);
  }
  for (const u of urls) {
    expect(u).not.toMatch(/^\/(conair|arcade|marbles|walletroyale|welldone|fivepointtwo|forenite-web)(\/|$|-)/);
    expect(u).not.toMatch(/\.(gba|gbc|gb|sav|srm|zip)\b/i);
    expect(u).not.toMatch(/github\.com/);
  }
  // The page's own links: OpenStreetMap's credit (a new tab, never the opener) and back to the homepage's games.
  const jumps = ['present-h', 'eras-h', 'courses-h', 'plays-h', 'kept-h', 'endings-h', 'holes-h', 'hood-h', 'built-h'];
  expect(Array.from(container.querySelectorAll('main a')).map((a) => a.getAttribute('href'))).toEqual([...jumps.map((id) => `#${id}`), 'https://www.openstreetmap.org/copyright', '/#games']);
  // The jump links name every section, in order, and each lands on a heading that exists.
  expect(Array.from(container.querySelectorAll('main section.sec h2')).map((h) => h.id)).toEqual(jumps);
  expect(container.querySelector('nav.gm-toc')).toHaveAttribute('aria-label', 'On this page');
  const osm = container.querySelector('main a[href^="https://"]')!;
  expect(osm).toHaveAttribute('target', '_blank');
  expect(osm).toHaveAttribute('rel', 'noopener noreferrer');
});

// Wes, 3 Dec 2026: "add a seciton that shows every hole at marsh landing, and the source data and how we made each hole
// accurately on the gameboy color with claude". Pictures from the game repo's tools/site/holes.py: our own drawings of
// OpenStreetMap data and the game's art only.
describe('Marsh Landing, hole by hole', () => {
  const section = () => {
    render(<FridaysPage />);
    return screen.getByRole('heading', { level: 2, name: 'Marsh Landing, hole by hole' }).closest('section')!;
  };

  test('it sits between the endings and under the hood', () => {
    render(<FridaysPage />);
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    const at = h2s.indexOf('Marsh Landing, hole by hole');
    expect(h2s[at - 1]).toBe('Four endings');
    expect(h2s[at + 1]).toBe('Under the hood');
  });

  test('its sources and three steps, on hole 3', () => {
    const s = section();
    expect(Array.from(s.querySelectorAll('dt')).map((d) => d.textContent)).toEqual([
      'OpenStreetMap',
      "The club's scorecard",
      "Satellite views and the club's flyovers",
    ]);
    const steps = Array.from(s.querySelectorAll('.gm-step img'));
    expect(steps.map((i) => path.basename(i.getAttribute('src')!))).toEqual(['stage-1-map.png', 'stage-2-grid.png', 'stage-3-color.png']);
    for (const img of steps) {
      const src = img.getAttribute('src')!;
      expect(inPublic(src)).toBe(true);
      expect(pngSize(src)).toEqual({ width: Number(img.getAttribute('width')), height: Number(img.getAttribute('height')) });
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img.getAttribute('alt')).toBeTruthy();
    }
    expect(s.textContent).toMatch(/hole 3: par 4, 437 yards/);
  });

  test('18 hole figures, in order, each with its real size, a caption and an alt, not a link', () => {
    const s = section();
    const figs = Array.from(s.querySelectorAll('figure.gm-hole'));
    expect(figs).toHaveLength(18);
    figs.forEach((f, i) => {
      const n = i + 1;
      const img = f.querySelector('img')!;
      const src = img.getAttribute('src')!;
      expect(src).toBe(`/games/${SLUG}/holes/hole-${String(n).padStart(2, '0')}.png`);
      expect(inPublic(src)).toBe(true);
      expect(pngSize(src)).toEqual({ width: Number(img.getAttribute('width')), height: Number(img.getAttribute('height')) });
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img.getAttribute('alt')).toBe(`Hole ${n} of Marsh Landing: the map outline beside the Game Boy Color version`);
      expect(img.closest('a')).toBeNull();
      expect(f.querySelector('figcaption')!.textContent).toMatch(new RegExp(`^Hole ${n}Par [345] · \\d{3} yd · Handicap \\d{1,2}$`));
      expect(f.closest('.print')).toBeNull();
    });
    expect(figs[2].querySelector('figcaption')!.textContent).toBe('Hole 3Par 4 · 437 yd · Handicap 1');
    // The Gold card: 6,836 yards, par 72, every handicap once.
    const caps = figs.map((f) => f.querySelector('figcaption span:last-child')!.textContent!);
    const nums = caps.map((c) => c.match(/Par (\d) · (\d+) yd · Handicap (\d+)/)!.slice(1).map(Number));
    expect(nums.reduce((t, [p]) => t + p, 0)).toBe(72);
    expect(nums.reduce((t, [, y]) => t + y, 0)).toBe(6836);
    expect(nums.map(([, , h]) => h).sort((a, b) => a - b)).toEqual(Array.from({ length: 18 }, (_, i) => i + 1));
  });

  test('it credits OpenStreetMap', () => {
    const s = section();
    const credit = s.querySelector('.gm-credit')!;
    expect(credit.textContent).toBe('Map data © OpenStreetMap contributors.');
    expect(credit.querySelector('a')).toHaveAttribute('href', 'https://www.openstreetmap.org/copyright');
  });

  test('its words name the Game Boy Color only, with no em dash', () => {
    const s = section();
    const alts = Array.from(s.querySelectorAll('img')).map((i) => i.getAttribute('alt')).join(' ');
    for (const w of [s.textContent, alts]) {
      expect(w).not.toMatch(/advance|\bgba\b/i);
      expect(w).not.toMatch(/—/);
    }
  });
});

test('the page stays out of search, has its own card and is not in the sitemap', () => {
  expect(metadata.robots).toEqual({ index: false, follow: false });
  const og = (metadata.openGraph?.images as { url: string }[])[0].url;
  expect(og).toBe(`/og-${SLUG}.png`);
  expect(inPublic(og)).toBe(true);
  expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', images: [`/og-${SLUG}.png`] });
  const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
  expect(sitemap).not.toMatch(/\/games/);
});

test('the copy has no em dash', () => {
  const { container } = render(<FridaysPage />);
  const main = container.querySelector('main')!;
  const alts = Array.from(main.querySelectorAll('img')).map((i) => i.getAttribute('alt')).join(' ');
  for (const text of [main.textContent, alts, String(metadata.description), JSON.stringify(ENTRY)]) {
    expect(text).not.toMatch(/—/);
  }
});

// Wes, 25 Dec 2026: "lets make fridays with dad a live linked page and also make it featured on my home page please".
describe('published on the homepage', () => {
  test('the entry is complete and its pictures exist', () => {
    expect(ENTRY).toMatchObject({
      name: 'Fridays with Dad',
      kind: 'Game Boy Color · C',
      badge: 'Private build',
      fit: 'shot',
      href: `/games/${SLUG}`,
      cta: 'About the game →',
      added: '2026-12-25',
    });
    expect([ENTRY.subtitle, ENTRY.description, ENTRY.alt, ENTRY.image].every(Boolean)).toBe(true);
    expect(ENTRY.image).toBe(`/projects/${SLUG}.png`);
    expect(inPublic(ENTRY.image)).toBe(true);
    expect(ENTRY.trailer).toMatchObject({ src: `/games/${SLUG}/trailer.mp4`, poster: `/games/${SLUG}/poster.png`, label: 'Fridays with Dad trailer', width: 960, height: 864 });
    expect(ENTRY.trailer!.silent).toBeUndefined();
    expect(inPublic(ENTRY.trailer!.poster)).toBe(true);
  });

  test('it is the first game, the newest project, and the Latest card at the head of the highlights row', () => {
    expect(GAMES[0].key).toBe('fridays');
    expect(homeProjects()[0].key).toBe('fridays');
    expect(homeProjects()[0].category).toBe('games');
    expect(highlights()[0]).toMatchObject({ latest: true });
    expect(highlights()[0].project.key).toBe('fridays');
    expect(LATEST).toBe('fridays');
    expect(filterItems().find((f) => f.id === 'games')!.count).toBe(4);
  });

  test('the rendered homepage links to it from the highlights row and from its tile', () => {
    // jsdom draws nothing: a canvas context whose every method is a no-op (as in home.test.tsx).
    HTMLCanvasElement.prototype.getContext = jest.fn(
      () => new Proxy({}, { get: (t: Record<string, unknown>, k: string) => (k in t ? t[k] : jest.fn()) }),
    ) as never;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const HomePage = require('@/app/page').default;
    const { container } = render(<HomePage />);
    const card = container.querySelector('article.hl.is-latest')!;
    expect(card.querySelector('h3')).toHaveTextContent('Fridays with Dad');
    expect(card.querySelector('a.btn')).toHaveAttribute('href', `/games/${SLUG}`);
    const links = Array.from(container.querySelectorAll(`a[href="/games/${SLUG}"]`));
    expect(links.length).toBeGreaterThanOrEqual(3);
    for (const a of links) expect(a).not.toHaveAttribute('target');
  });

  // Still a page about the game only: like every game page it is out of the sitemap, and the friend games' pages
  // never name it.
  test('the sitemap does not list it', () => {
    const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
    expect(sitemap).not.toContain(SLUG);
  });
});
