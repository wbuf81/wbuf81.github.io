# Swarm Breaker: Bard Edition, the game page (`/games/swarm-breaker`)

Published 30 Dec 2026 with a tile in the Gaming list (Wes: "publish it all yes"); the Latest card and highlights row were left as they were.

30 Dec 2026. Wes: "make me a page on my website … like my dash christmas game page and my conair page and my fridays with dad
page about the game, all the art, and also make a 60second trailer video". Built like Cresty Dash's page.

`noindex`, out of the sitemap, its own card, no entry in `lib/projects.ts`. `__tests__/swarm-breaker.test.tsx` fails if any other
file of the app, `lib/` or `public/` names it. To publish it, when Wes says so:

1. Put this at the top of `GAMES` in `lib/projects.ts`, with that day's date:

   ```ts
   {
     key: 'swarm', added: 'YYYY-MM-DD', name: 'Swarm Breaker', kind: 'Game Boy Color · C', fit: 'shot', badge: 'Private build',
     image: '/projects/swarm-breaker.png',
     alt: 'The Swarm Breaker: Bard Edition title screen: soldiers on a wall watching a swarm come down a road at sunset',
     subtitle: 'A tower defense game starring my family and our dog',
     description: 'We land on a quiet planet, Daisy starts to growl, and the ground opens up. Ten maps, four towers, a storm on the B button, and a manga-style opening with all five of us in it, on a Game Boy Color cartridge.',
     href: '/games/swarm-breaker',
     cta: 'About the game →',
     trailer: { src: '/games/swarm-breaker/trailer.mp4', poster: '/games/swarm-breaker/poster.png', label: 'Swarm Breaker trailer', width: 960, height: 864 },
   },
   ```
2. Remove the "held until it is published" tests and update the ones that count games.
3. Ask Wes about the highlights row and the Latest card.

Rules: first names only, no ages, nothing about where anyone lives or goes, never the family photo. No ROM, download, save or
link to the project. The page says "made for a ModRetro Chromatic", not that it was tested on one: change that only once it was.
Pictures and trailer: `python3 scripts/games/swarm-breaker-shots.py`.
