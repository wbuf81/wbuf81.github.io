import fs from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import SwarmBreakerPage, { metadata } from '@/app/games/swarm-breaker/page';
import { AGENTS, TOOLS, PERSONAL, GAMES } from '@/lib/projects';

jest.mock('next/navigation', () => ({ usePathname: () => '/games/swarm-breaker' }));

/*
 * The page builds and deploys, but until Wes publishes it nothing may
 * link to it or show it (docs/superpowers/specs/2026-12-30-swarm-breaker-page-design.md). When he does, the "held until it is published" block goes.
 */

const ROOT = process.cwd();
const SLUG = 'swarm-breaker';
const inPublic = (p: string) => fs.existsSync(path.join(ROOT, 'public', p));

test('one h1, the game’s name, and every jump link has its section', () => {
  const { container } = render(<SwarmBreakerPage />);
  const h1s = screen.getAllByRole('heading', { level: 1 });
  expect(h1s).toHaveLength(1);
  expect(h1s[0]).toHaveTextContent('Swarm Breaker: Bard Edition');
  const jumps = Array.from(container.querySelectorAll('.gm-toc a')).map((a) => a.getAttribute('href')!.slice(1));
  expect(jumps).toEqual(Array.from(container.querySelectorAll('.sec-h h2')).map((h) => h.id));
});

test('the trailer has controls and its sound, and never plays by itself', () => {
  const { container } = render(<SwarmBreakerPage />);
  const videos = container.querySelectorAll('video');
  expect(videos).toHaveLength(1);
  const video = videos[0];
  expect(video).toHaveAttribute('controls');
  expect(video).toHaveAttribute('poster', `/games/${SLUG}/poster.png`);
  expect(video).toHaveAttribute('width', '960');
  expect(video).toHaveAttribute('height', '864');
  expect(video.closest('.print')).toHaveClass('gm-trailer', 'gbc');
  expect(video.querySelector('source')).toHaveAttribute('src', `/games/${SLUG}/trailer.mp4`);
  expect(video.autoplay).toBe(false);
  expect(video.muted).toBe(false);
  expect(inPublic(`/games/${SLUG}/trailer.mp4`)).toBe(true);
  expect(inPublic(`/games/${SLUG}/poster.png`)).toBe(true);
});

test('every picture is the Game Boy Color’s screen at 4x, lazy, described, not a link, and its file exists', () => {
  const { container } = render(<SwarmBreakerPage />);
  const imgs = Array.from(container.querySelectorAll('main img'));
  expect(imgs.length).toBeGreaterThanOrEqual(20);
  for (const img of imgs) {
    const src = img.getAttribute('src')!;
    expect(src).toMatch(new RegExp(`^/games/${SLUG}/[a-z0-9-]+\\.png$`));
    expect(img).toHaveAttribute('width', '640');
    expect(img).toHaveAttribute('height', '576');
    expect(img).toHaveClass('ph', 'shot', 'gbc');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img.getAttribute('alt')).toBeTruthy();
    expect(img.closest('a')).toBeNull();
    expect(inPublic(src)).toBe(true);
  }
});

// The page itself, not the shared footer, whose Connect column links Wes's GitHub profile on every page.
test('nothing on the page points at the web games, a ROM, a save or the code', () => {
  const { container } = render(<SwarmBreakerPage />);
  for (const el of Array.from(container.querySelectorAll('[href]'))) {
    expect(el.getAttribute('href')).not.toMatch(/^\/(conair|arcade|marbles|walletroyale|welldone|fivepointtwo|forenite-web)(\/|$|-)/);
  }
  const urls = Array.from(container.querySelectorAll('main [href], main [src]')).map((el) => el.getAttribute('href') ?? el.getAttribute('src')!);
  for (const u of urls) {
    expect(u).not.toMatch(/\.(gba|gbc|gb|sav|srm|zip)\b/i);
    expect(u).not.toMatch(/github\.com/);
  }
  expect(Array.from(container.querySelectorAll('main a')).map((a) => a.getAttribute('href')).filter((h) => !h!.startsWith('#'))).toEqual(['/#games']);
  expect(fs.readdirSync(path.join(ROOT, 'public/games', SLUG)).filter((f) => !/\.(png|mp4)$/.test(f))).toEqual([]);
});

test('no em dash, and no child’s age or school', () => {
  const { container } = render(<SwarmBreakerPage />);
  const main = container.querySelector('main')!;
  const words = [main.textContent, Array.from(main.querySelectorAll('[alt], [aria-label]')).map((e) => `${e.getAttribute('alt') ?? ''} ${e.getAttribute('aria-label') ?? ''}`).join(' '), JSON.stringify(metadata)].join(' ');
  expect(words).not.toMatch(/—/);
  expect(words).not.toMatch(/years? old|year-old|school|academy|\bgrade\b/i);
});

test('the page stays out of search, has its own card and is not in the sitemap', () => {
  expect(metadata.robots).toEqual({ index: false, follow: false });
  expect((metadata.openGraph?.images as { url: string }[])[0].url).toBe(`/og-${SLUG}.png`);
  expect(metadata.twitter).toMatchObject({ card: 'summary_large_image', images: [`/og-${SLUG}.png`] });
  expect(inPublic(`/og-${SLUG}.png`)).toBe(true);
  expect(fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8')).not.toMatch(/\/games/);
});

describe('held until it is published', () => {
  test('it is in no list the homepage reads', () => {
    expect([...AGENTS, ...TOOLS, ...PERSONAL, ...GAMES].filter((p) => /swarm.?breaker/i.test(JSON.stringify(p)))).toEqual([]);
  });

  test('nothing else in the app, lib/ or public/ mentions it', () => {
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
    const own = [path.join(ROOT, 'app/games', SLUG), path.join(ROOT, 'public/games', SLUG)];
    const text = /\.(tsx?|jsx?|mjs|html?|xml|txt|json|md|svg|webmanifest)$/i;
    const files = ['app', 'lib', 'public'].flatMap((d) => walk(path.join(ROOT, d))).filter((f) => text.test(f) && !own.some((o) => f.startsWith(o + path.sep)));
    expect(files).toContain(path.join(ROOT, 'public/sitemap.xml'));
    expect(files.filter((f) => /swarm.?breaker/i.test(fs.readFileSync(f, 'utf8')))).toEqual([]);
  });
});
