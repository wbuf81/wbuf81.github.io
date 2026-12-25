# Fridays with Dad: the game page (`/games/fridays-with-dad`), held until Christmas

2 Dec 2026. A page about Fridays with Dad, the golf game Wes made for his dad on a Game Boy Color cartridge, built the
way CON AIR's page is (`docs/superpowers/specs/2026-11-24-games-section-con-air-design.md`), and **hidden until it is
published**.

## Wes's calls

- 2 Dec 2026: "I dont want to publish it yet tho on the main page bc its a christmas present for my dad, btu i want to
  get the page ready and live unpublished". The page builds and deploys; nothing links to it.
- 2 Dec 2026: "always have this page show the gameboy color and only reference gameboy color pelase". The game also has
  a Game Boy Advance version; the page shows the Color game only and never names another version. A first draft had a
  "Two versions" section pairing Color and Advance screens; it was removed with this call, along with the Advance's
  hardware notes and toolchain chips.

- 2 Dec 2026: "can you update the trailer and the page to show the secret endings at each course ?". The page gained
  "Four endings" (below). Because he asked for them, the Marsh Landing lunch ending is shown though it names the
  restaurant, and the endings' people are named as the game names them.

## Hidden

**No longer hidden.** Wes published the page on 25 Dec 2026: the entry moved to the top of `GAMES` and the game
became the first card of the highlights row. What follows is how it was held until then.

- The homepage entry is written and waiting in `HELD_GAMES` (`lib/projects.ts`): key `fridays`, badge `Private build`,
  kind `Game Boy Color · C`, `href` `/games/fridays-with-dad`, `cta` "About the game →", a 10:9 trailer. Nothing in the
  app reads `HELD_GAMES`, so there is no tile, no highlights card and no count change (checked: the built `out/` names
  the page only in its own files; the unused list is dropped from the bundles).
- `noindex`, out of the sitemap, its own card `public/og-fridays-with-dad.png`, crawlable for link previews.
- `__tests__/fridays-with-dad.test.tsx` fails if any file under `app/` outside the page's folder, the sitemap, robots.txt
  or anything else in `public/` names it, if the app reads `HELD_GAMES`, or if the rendered homepage shows it.
- Publishing: CLAUDE.md › Fridays with Dad › "To publish it" (move the entry to the top of `GAMES` with that day's
  date, give `TrailerPrint` the trailer's 10:9, update the tests, ask Wes about the highlights row).

## Pictures

- Every picture is the Color game's own 160x144 emulator screenshot (`build/site/shots-gbc/` in the game repo), 4x
  nearest-neighbour to 640x576, so the page's prints are 10:9 throughout (`ShotPrint gbc`, `.ph.gbc`). CON AIR keeps 3:2.
- The trailer is cut from Color footage at 960x864; its print is narrower (`.gm-trailer.gbc`) so it stands about as tall
  as CON AIR's. Poster: the trailer folder's `poster.png`, else the title at 6x.
- The homepage print (960x480) and the card (1200x630) are the title at 3x and 4x, centred on the title's own blue.
- `scripts/games/fridays-with-dad-shots.py` copies only the shots listed in it, each looked at first.

### Chosen and left out, and why

- **Mom's scenes are in** (`hat`, `mom-greeting`, `mom-offer`): on the Color they are her portrait and her words on a
  page of their own, with no course map and no hole number. (The Advance version's drinks scene is drawn over the course
  map with the family's house on it; that kind of picture never goes on the page.)
- **The lunch ending** was first left out because it names the restaurant; since Wes asked for the endings it is in, in
  the Marsh Landing group (see Four endings). The sunset page moved there from Things we kept, which took the typed
  Memory (`memory-card-typed`) in its place.
- The scanned Memory (`memory-card`) shows the front nine only, with "Jeff" and "Wes" in their own hands and no
  signature, so it is used. The Memories list shows other players by first name and one by initial (as the game
  stores them); no surname.
- `golfer-dad` is the same picture as `era-today` on the Color, so it is used once, under Dad through the years.
- `menu`, `cel-birdie`, `cel-eagle`, `cel-bogey`, `hat-reply`, `hole-card-pebble-7` were not needed.
- "The Bard Invitational" (the game's name for a full 18) appears on the round page; it is Wes's own surname, already the
  site's name.

## Four endings

Section after Things we kept, h2 "Four endings", an h3 and a row of prints (`.gm-ending`, `.gm-grid.four`) per course.
How they are reached, from `build/site/shots-gbc/ENDINGS.txt` and `src/flow/flow_round.c`, `src/ui/ui_menu.c`: the first
finished 18-hole round plays the ending of its course, once per cartridge; then Options gains Watch ending, which plays
the ending of the course loaded (the last picked or played). The other three are therefore found, not given: "secret"
is fair, but the page says "there to be found". Every ending opens on the same sunset (FOR DAD. / I LOVE YOU.) and
Wes's question (WANNA GO GET LUNCH?); YES leads to the course's picture and Dad's pages, then the same THE END page.

Paragraph: "The first time you finish 18 holes, the game ends: a sunset, For Dad, I love you, and me asking whether he
wants to go get lunch. Say yes and the ending turns to the course you just played, with a picture and a few lines from
Dad, each from a real story. Only that one plays by itself. After it, Options gains Watch ending, which plays the ending
of whichever course is picked, so the other three are there to be found. The sunset and the last page are the same at
every course."

Prints (the screens' text, " / " a line break):
- Marsh Landing: the sunset (FOR DAD. / I LOVE YOU.); WES: WANNA GO / GET LUNCH? / YES NO; the Sierra Grille, DAD: THINK
  THEY HAVE / THE WHOLE / ENCHILADA TODAY?; FRIDAYS WITH DAD / THE END / LOVE, WES / CHRISTMAS 2026.
- Royal County Down: the links picture; DAD: REMEMBER WHAT / MY CADDIE SAID?; DAD: "LEAVE HER LIE, / LADDIE. / SHE'S DEAD."
- TPC Sawgrass: DAD: REMEMBER PLAYING / HERE WITH LEN / MATTIACE?; YOUR SHOES FELL / APART AND HE / DROVE YOU TO THE;
  CART BARN TO CUT / THEM UP.; JOSH AND I ARE / STILL LAUGHING. (The picture of four golfers is behind each page, so the
  bare picture is not repeated.)
- Pebble Beach: the picture (a young Dad, Mom and a small child); DAD: I PLAYED HERE / ALL THE TIME / IN THE 70S.; THAT
  WAS / CALIFORNIA. / MOM, ME, AND; IN '79 YOUR / SISTER AMBER.

Not used: the bare Marsh Landing and TPC Sawgrass pictures (each is behind its own pages), the repeated sunset, question
and THE END pages of the other three courses, and the NO path ("OK. NEXT FRIDAY THEN.", not captured).

The trailer's caption reads from `TRAILER_LENGTH` at the top of the page.

## Copy

British spelling, as CON AIR's page. First names only. No repo statistics. Every claim checked against the game's code
and docs (`docs/design.md`, `docs/four-course-contract.md`, `src/logic/clubs.c`, `src/logic/unlocks.h`,
`src/logic/save.h`, `src/four/four_text.c`, `tools/four/gen_four.py`, `assets/aces.json`, `docs/art-prompts.md`,
`docs/fuzz.md`, `tools/handwriting/README.md`, `src/audio/`), and the owner's hardware reports.

- **Hero:** eyebrow "Games I've made · Game Boy Color · 2026"; h1 "Fridays with Dad"; lede "A golf game I made for my dad
  for Christmas. He and I play our home course on Fridays, so I put the course, the two of us and our real scorecards on
  a Game Boy Color cartridge." Trailer: "60 seconds, with sound", never plays by itself.
- **Facts:** Runs on / Game Boy Color / played on a ModRetro Chromatic · Screen / 160 × 144 / pixels, four colours to
  each 8 by 8 tile · Courses / Four / 72 holes laid out from maps of the real courses · Cartridge / 2 MB / with a battery
  save for rounds and records.
- **The present**, **Dad through the years**, **Four courses**, **How it plays** (hole card, swing, wind and lies, the
  green, the result, the scorecard), **Things we kept**, **Under the hood** (ten notes), **How it was built** (chips: C,
  GBDK-2020, PyBoy, SameBoy, Python, OpenStreetMap), and the closing card "One cartridge". The wording is in
  `app/games/fridays-with-dad/page.tsx`.

### Corrections to the first draft, and what settled them

- Mom: the hat is before the round, and only when Dad is picked as he is today (`docs/design.md` "Wear a hat"); the drinks
  are during a round at Marsh Landing only. The draft had both "during the round".
- Golfers: the facts strip's Golfers cell made way for Screen (the Color-only call); "two golfers, Dad at four ages and
  me" is now in The present.
- Lede: "Then I built it again for the Game Boy Advance." dropped (the Color-only call).
- Eras: four portraits, but three sets of numbers: the 1970s play with his forties' numbers (`src/logic/clubs.c`).
- Records keeps recent rounds (the last 24 per course group, `SAVE_HIST_MAX`), not every round.
- Memories: the newest card is open from the start; each other opens when an 18 at Marsh Landing beats its best real
  score (`src/logic/unlocks.h`). The Trophy Case's second shelf fills as you play.
- The handwriting: the names are traced from the scans; the digits are redrawn after Dad's numerals
  (`tools/handwriting/README.md`).
- The music player is the game's own, in assembly, not hUGEDriver (`src/audio/audio.c`).
- Hardware: the cartridge is confirmed on two ModRetro Chromatics with its save; an earlier build ran on an Analogue
  Pocket. Not yet confirmed on an original Game Boy Color, so the page does not claim it.
- "Played each build on the real hardware" became "played the builds on the real hardware".
