# Cresty Dash: the game page (`/games/cresty-dash`), held until the present is given

26 Dec 2026. A page about Cresty Dash, the Game Boy Color game Wes made for his nephew Dash for Christmas, built the way
Fridays with Dad's page is (`2026-12-02-fridays-with-dad-page-design.md`).

Wes: "make me a page like my fridays with dad page on this game with the trailer and how we made it and all that. make it
unlinked for now, well link it on the main page after i give it to him for christmas".

## Hidden

`noindex`, out of the sitemap, its own card, no entry in `lib/projects.ts`. `__tests__/cresty-dash.test.tsx` fails if any
other file of the app, `lib/` or `public/` names it.

To publish it, when Wes says so:

1. Put this at the top of `GAMES` in `lib/projects.ts`, with that day's date:

   ```ts
   {
     key: 'cresty', added: 'YYYY-MM-DD', name: 'Cresty Dash', kind: 'Game Boy Color · C', fit: 'shot', badge: 'Private build',
     image: '/projects/cresty-dash.png',
     alt: 'The Cresty Dash title screen: a crested gecko in a Santa hat leaping over the snow',
     subtitle: 'A jumping game I made for my nephew for Christmas',
     description: 'A crested gecko runs, jumps, flies a sleigh and walks on the ceiling, in time to old carols. It opens as a present, and the cartridge can be loaded again with the next game we make.',
     href: '/games/cresty-dash',
     cta: 'About the game →',
     trailer: { src: '/games/cresty-dash/trailer.mp4', poster: '/games/cresty-dash/poster.png', label: 'Cresty Dash trailer', width: 960, height: 864 },
   },
   ```
2. Remove the "held until it is published" tests and update the ones that count games.
3. Ask Wes about the highlights row and the Latest card.

## Rules

- Public page, public repo, children in the game: first names only, no ages, nothing about where anyone lives or goes.
  Look at every new Idea Machine picture, and the trailer, for place names before copying it.
- No ROM, download, save file or link to the project. No repo statistics.
- The leaderboard picture's scores are made up, and its caption says so.
- The page says "made for a ModRetro Chromatic". It does not say the game was tested on one: change that only once it was.
- Pictures and trailer: `python3 scripts/games/cresty-dash-shots.py`. After a new cut, check `TRAILER_LENGTH` in the page.
- The numbers (2 MB, three levels of 40 to 50 seconds, 149 and 179 beats a minute, seven colours, 28 words a reel) were
  checked against the game on 26 Dec 2026.
