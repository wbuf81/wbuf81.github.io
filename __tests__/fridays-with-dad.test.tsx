import fs from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import FridaysPage, { metadata } from '@/app/games/fridays-with-dad/page';
import { AGENTS, TOOLS, PERSONAL, GAMES, HELD_GAMES, homeProjects, buildCounts, filterItems, highlights } from '@/lib/projects';

jest.mock('next/navigation', () => ({ usePathname: () => '/games/fridays-with-dad' }));

/*
 * Fridays with Dad is a Christmas present for Wes's dad: the page builds and deploys, but until it is published nothing
 * may link to it or show it (CLAUDE.md › Fridays with Dad). These tests hold the page to the CON AIR page's rules and
 * keep it hidden. It shows and names the Game Boy Color game only (Wes, 2 Dec 2026: "always have this page show the
 * gameboy color and only reference gameboy color pelase").
 */

const ROOT = process.cwd();
const SLUG = 'fridays-with-dad';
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

test('every screenshot is the Game Boy Color’s screen at 4x, lazy, described, not a link, and its file exists', () => {
  const { container } = render(<FridaysPage />);
  const imgs = Array.from(container.querySelectorAll('main img'));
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

test('the copy, the metadata and the held entry name the Game Boy Color only', () => {
  const { container } = render(<FridaysPage />);
  const main = container.querySelector('main')!;
  const words = [
    main.textContent,
    Array.from(main.querySelectorAll('[alt], [aria-label]')).map((e) => `${e.getAttribute('alt') ?? ''} ${e.getAttribute('aria-label') ?? ''}`).join(' '),
    JSON.stringify(metadata),
    JSON.stringify(HELD_GAMES),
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
  // The only link in the page's own content goes back to the homepage's games.
  expect(Array.from(container.querySelectorAll('main a')).map((a) => a.getAttribute('href'))).toEqual(['/#games']);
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
  for (const text of [main.textContent, alts, String(metadata.description), JSON.stringify(HELD_GAMES)]) {
    expect(text).not.toMatch(/—/);
  }
});

describe('held until it is published', () => {
  const held = HELD_GAMES.find((g) => g.key === 'fridays')!;

  test('the held entry is complete and its pictures exist', () => {
    expect(held).toMatchObject({
      name: 'Fridays with Dad',
      kind: 'Game Boy Color · C',
      badge: 'Private build',
      fit: 'shot',
      href: `/games/${SLUG}`,
      cta: 'About the game →',
    });
    expect(held.added).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect([held.subtitle, held.description, held.alt, held.image].every(Boolean)).toBe(true);
    expect(held.image).toBe(`/projects/${SLUG}.png`);
    expect(inPublic(held.image)).toBe(true);
    expect(held.trailer).toMatchObject({ src: `/games/${SLUG}/trailer.mp4`, poster: `/games/${SLUG}/poster.png`, label: 'Fridays with Dad trailer', width: 960, height: 864 });
    expect(inPublic(held.trailer!.poster)).toBe(true);
    expect(fs.existsSync(path.join(ROOT, `app/games/${SLUG}/page.tsx`))).toBe(true);
  });

  test('it is in no list the homepage reads, so no tile, no highlights card and no count', () => {
    const keys = [...AGENTS, ...TOOLS, ...PERSONAL, ...GAMES].map((p) => p.key);
    expect(keys).not.toContain('fridays');
    expect(GAMES.some((g) => g.href === held.href)).toBe(false);
    expect(homeProjects().map((p) => p.key)).not.toContain('fridays');
    expect(highlights().map((h) => h.project.key)).not.toContain('fridays');
    const all = filterItems().find((f) => f.id === 'all')!;
    expect(all.count).toBe(keys.length);
    expect(buildCounts().home).toBe(PERSONAL.length + GAMES.length);
  });

  test('the rendered homepage does not show it', () => {
    // jsdom draws nothing: a canvas context whose every method is a no-op (as in home.test.tsx).
    HTMLCanvasElement.prototype.getContext = jest.fn(
      () => new Proxy({}, { get: (t: Record<string, unknown>, k: string) => (k in t ? t[k] : jest.fn()) }),
    ) as never;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const HomePage = require('@/app/page').default;
    const { container } = render(<HomePage />);
    expect(container.innerHTML).not.toMatch(/fridays/i);
  });

  // So nothing links to it by accident: outside its own folder, no file of the app and nothing public names it,
  // and nothing in the app reads HELD_GAMES.
  test('nothing in the app, the sitemap, robots.txt or the rest of public/ mentions it', () => {
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(dir, e.name);
        return e.isDirectory() ? walk(p) : [p];
      });
    const own = [path.join(ROOT, 'app/games', SLUG), path.join(ROOT, 'public/games', SLUG)];
    const text = /\.(tsx?|jsx?|mjs|css|html?|xml|txt|json|md|svg|webmanifest)$/i;
    const files = [...walk(path.join(ROOT, 'app')), ...walk(path.join(ROOT, 'public'))].filter(
      (f) => text.test(f) && !own.some((o) => f.startsWith(o + path.sep)),
    );
    expect(files).toContain(path.join(ROOT, 'public/sitemap.xml'));
    expect(files).toContain(path.join(ROOT, 'public/robots.txt'));
    const offenders = files.filter((f) => {
      const s = fs.readFileSync(f, 'utf8');
      return s.includes(SLUG) || /HELD_GAMES/.test(s);
    });
    expect(offenders).toEqual([]);
  });
});
