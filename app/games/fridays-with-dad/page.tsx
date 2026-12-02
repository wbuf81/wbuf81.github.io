import type { Metadata } from 'next';
import { Nav } from '../../components/Nav';
import Footer from '../../components/Footer';
import Print from '../../components/home/Print';
import { ShotPrint as GameShot, Section, type Shot } from '../shared';
import '../games.css';

/*
 * Fridays with Dad, a golf game Wes made for his dad for Christmas 2026, on a Game Boy Color cartridge
 * (spec: docs/superpowers/specs/2026-12-02-fridays-with-dad-page-design.md).
 *
 * THE GAME BOY COLOR ONLY (Wes, 2 Dec 2026: "always have this page show the gameboy color and only reference gameboy
 * color pelase"): every picture is the Color game at 4x (640x576, 10:9), the trailer is cut from Color footage, and no
 * word of the copy, alt text or metadata names another version.
 *
 * HIDDEN UNTIL IT IS PUBLISHED: it is a present, so nothing on the site links here (CLAUDE.md › Fridays with Dad).
 * Its homepage entry waits in HELD_GAMES (lib/projects.ts), which nothing in the app reads.
 *
 * A page about the game, not the game: no ROM, no download, no link to the private repo, never a word about the
 * unlinked web games. Private: first names only, nothing that says or shows where anyone lives (Mom's scene beside
 * the house is left out), no surnames from the real scorecards. Every number was checked against the game's code
 * and docs on 2 Dec 2026; if the game changes, recheck rather than trust the page.
 */

const DESCRIPTION = 'A golf game I made for my dad for Christmas, on a Game Boy Color cartridge: how it plays and how it was built.';
const CARD = { url: '/og-fridays-with-dad.png', width: 1200, height: 630, alt: 'The Fridays with Dad title screen' };

export const metadata: Metadata = {
  title: 'Fridays with Dad · Wesley Bard',
  description: DESCRIPTION,
  // A child route's openGraph replaces the parent's images, so the page names its own card.
  openGraph: { title: 'Fridays with Dad · Wesley Bard', description: DESCRIPTION, url: '/games/fridays-with-dad', images: [CARD] },
  twitter: { card: 'summary_large_image', title: 'Fridays with Dad · Wesley Bard', description: DESCRIPTION, images: [CARD.url] },
  robots: { index: false, follow: false },
};

const DIR = '/games/fridays-with-dad';

/** The trailer print's caption, right-hand side: its length. Set it whenever a new cut is copied in. */
const TRAILER_LENGTH = '63 seconds, with sound';

// Every picture here is the Game Boy Color's 160x144 at 4x.
function ShotPrint({ shot, at }: { shot: Shot; at: number }) {
  return <GameShot shot={shot} at={at} dir={DIR} gbc />;
}

const PRESENT: Shot[] = [
  {
    file: 'title.png', caption: ['Title screen', 'Press start'],
    alt: 'The title screen: Fridays with Dad, at Marsh Landing Country Club, over the front nine of one of our real 2025 cards with Jeff and Wes pencilled in, the duck, a pencil, Press start, and Dad and me in portrait',
  },
  {
    file: 'golfer-wes.png', caption: ['Golfer', 'Me'],
    alt: 'The golfer page with Dad and me side by side and me picked: four rows of dots for power, accuracy, short game and putting. Longest off the tee, anywhere on the map.',
  },
  { file: 'partner.png', caption: ['Partner', 'Play with Dad'], alt: 'The partner page with me as the golfer: me and Dad in his green cap, Play solo, and Play with Dad picked' },
  { file: 'hat.png', caption: ['Before the round', 'Put a hat on'], alt: 'Dad, bareheaded, above Mom holding out his green cap: Jeff, put a hat on!' },
  { file: 'mom-greeting.png', caption: ['During the round', 'Mom'], alt: 'Dad in his cap above Mom, waving: Hey honey! Hi Wes!' },
  { file: 'mom-offer.png', caption: ['During the round', 'A drink'], alt: 'Mom holding a can: or a Diet Coke? Above her the choices: Diet Coke, Coke Zero, Coors Light, or no thanks' },
];

const ERAS: Shot[] = [
  { file: 'era-1970s.png', caption: ['The 1970s', 'California days'], alt: 'The golfer page, Dad in the 1970s beside me: brown hair and round glasses. California days. Pebble every week.' },
  { file: 'era-40s.png', caption: ['His 40s', '1998 club champion'], alt: 'The golfer page, Dad in his forties beside me: dark hair and sunglasses. 1998 club champion. Scratch. Long, pure.' },
  { file: 'era-50s.png', caption: ['His 50s and 60s', 'Straight as string'], alt: 'The golfer page, Dad in his fifties and sixties beside me: greying hair and sunglasses. Straight as string, still plenty long.' },
  { file: 'era-today.png', caption: ['Today', 'Fairways and greens'], alt: 'The golfer page, Dad today beside me: white hair and sunglasses. Fairways and greens. Deadly from 100 in.' },
];

const COURSES: Shot[] = [
  { file: 'course-marsh.png', caption: ['Marsh Landing', 'Home course'], alt: 'The course page for Marsh Landing Country Club, tagged Home course: the clubhouse under the pines, par 72, 6,836 yards' },
  {
    file: 'course-rcd.png', caption: ['Royal County Down', "Dad's favourite"],
    alt: "The course page for Royal County Down, Championship Links, tagged Dad's favorite: dunes, the bay and the mountains, par 71, 7,206 yards",
  },
  {
    file: 'course-sawgrass.png', caption: ['TPC Sawgrass', 'Played it together'],
    alt: 'The course page for TPC Sawgrass, The Stadium Course, tagged Played it together: the island green with its flag, par 72, 7,352 yards',
  },
  {
    file: 'course-pebble.png', caption: ['Pebble Beach', "Dad's 1970s course"],
    alt: "The course page for Pebble Beach Golf Links, tagged Dad's 1970s course: the green on the point above the surf, par 72, 7,124 yards",
  },
  {
    file: 'play-marsh.png', caption: ['Marsh Landing', 'Hole 3, par 4'],
    alt: 'Dad on the 3rd tee at Marsh Landing with the lake down the right and the aim dots up the fairway: a driver for 220 yards, 3 mph of wind',
  },
  { file: 'play-rcd.png', caption: ['Royal County Down', 'Hole 1, par 5'], alt: 'Dad on the 1st tee at Royal County Down between purple heather, dunes and yellow gorse: a 6 iron for 150 yards, 6 mph of wind' },
  { file: 'play-sawgrass-17.png', caption: ['TPC Sawgrass', 'Hole 17, par 3'], alt: 'The 17th at TPC Sawgrass: the aim dots run across the water to the island green, a 9 iron for 118 yards' },
  { file: 'play-pebble-7.png', caption: ['Pebble Beach', 'Hole 7, par 3'], alt: 'Dad on the 7th tee at Pebble Beach, the green out on the point above the cliff and the sea: a sand wedge for 80 yards, 7 mph of wind' },
];

const WAYS: (Shot & { name: string; line: string })[] = [
  {
    file: 'hole-card-sawgrass-17.png', name: 'The hole card', caption: ['Hole card', 'TPC Sawgrass 17'],
    line: 'Before each hole: its par, stroke index and yardages, the whole hole from above, a picture of it and a fact. At Marsh Landing the facts include his holes in one and our 2025 scores.',
    alt: 'The hole card for TPC Sawgrass 17, par 3: the hole from above, a painting of the island green, yardages from three tees, and the fact: Alice Dye came up with the island green idea.',
  },
  {
    file: 'swing.png', name: 'The swing', caption: ['The swing', 'Power at 55'],
    line: 'Three presses: one starts the meter, one at the top sets the power, and one on the way back has to land on the accuracy mark. Miss it and the ball hooks or slices by as much as you missed. Casual has a slower meter and a wider mark.',
    alt: "The swing meter along the bottom of the screen on Marsh Landing's 3rd, the power set at 55 and the cursor on its way back",
  },
  {
    file: 'flight.png', name: 'Wind and lies', caption: ['Wind and lies', 'A drive in the air'],
    line: 'The wind changes from hole to hole at Marsh Landing and Sawgrass, and blows from one side all round at Royal County Down and Pebble Beach. Rough, sand and trees cost distance, water costs a stroke, and in the gorse the ball is lost.',
    alt: "A drive in the air off Marsh Landing's 3rd tee, the ball and its shadow over the fairway beside the lake",
  },
  {
    file: 'green.png', name: 'The green', caption: ['The green', '28 feet'],
    line: 'On the green the view zooms in and arrows show the slope. One meter sets the strength. A putt that dies on the lip drops in, and on Casual anything inside three feet is given.',
    alt: 'The green view on Marsh Landing 3: arrows across the green show the slope, and a dotted line runs to the cup, 28 feet away',
  },
  {
    file: 'cel-ace.png', name: 'The result', caption: ['The result', 'Hole in one'],
    line: "Every score gets its own banner and animation, from a snowman for an eight to a hole in one. Dad's at Marsh Landing are numbered on from his six real ones.",
    alt: 'Hole in one! Ace no. 7 at Marsh Landing, with confetti and the duck towing a banner over the green',
  },
  {
    file: 'scorecard.png', name: 'The scorecard', caption: ['The scorecard', 'After the front nine'],
    line: 'After each hole the card comes back and the score is pencilled in, with a circle round a birdie as on the real cards. Playing together, our names go in at the top in each other’s handwriting.',
    alt: 'The scorecard after the front nine at Marsh Landing, the names Dad and Wes and every score in pencil, a birdie circled: Dad 41, Wes 44. Wes makes par. Steady hands.',
  },
];

const KEPT: Shot[] = [
  {
    file: 'memories.png', caption: ['Memories', 'The real 2025 cards'],
    alt: 'The Memories list of the real 2025 cards by date, Friday 26 September 2025, Jeff 79, Wes 90, at the top, with the friends who played on others; the last still says Beat 76 to unlock',
  },
  { file: 'memory-card.png', caption: ['A Memory', '26 September 2025'], alt: 'One Memory opened: the scan of the real card for 26 September 2025, front nine, Jeff 41 and Wes 48 in their own handwriting' },
  {
    file: 'trophy-case.png', caption: ['Trophy Case', '1998 club champion'],
    alt: "The Trophy Case: the club champion's golfer statue on the top shelf, framed keepsakes below, and a shelf of medals and cups, some still silhouettes",
  },
  { file: 'records.png', caption: ['Records', 'My rounds'], alt: 'Records, My rounds: four rounds by number, golfer and course mark, with their scores' },
  {
    file: 'summary.png', caption: ['Round summary', '79, seven over'],
    alt: 'The card at the end of 18 at Marsh Landing: total 79, seven over, best a birdie on 11. Jeff averaged 80 in 2025: 1 better! Wes 98.',
  },
  { file: 'memory-card-typed.png', caption: ['A Memory', 'Typed out'], alt: 'The same Memory typed out: 26 September 2025 hole by hole, Jeff and Wes, the birdies circled. Jeff: 1 birdie. Wes: 2 birdies.' },
];

/** Each course's ending: its name, and the pages that tell its story (Wes, 2 Dec 2026: "show the secret endings at each course"). */
const ENDINGS: { id: string; course: string; shots: Shot[] }[] = [
  {
    id: "marsh", course: "Marsh Landing",
    shots: [
      { file: "ending-marsh-1.png", caption: ["Marsh Landing", "For Dad"], alt: "The first page: Dad and me walking up the fairway into the sunset, a duck crossing the sun. For Dad. I love you." },
      { file: "ending-marsh-2.png", caption: ["Marsh Landing", "Lunch?"], alt: "Over the sunset, my portrait and my question: Wanna go get lunch? Yes or no, with yes picked." },
      { file: "ending-marsh-3.png", caption: ["Marsh Landing", "Dad at lunch"], alt: "Dad and me at a table at the Sierra Grille, chips and drinks between us. Dad: Think they have the whole enchilada today?" },
      { file: "ending-marsh-4.png", caption: ["Marsh Landing", "The end"], alt: "The last page: Dad in his cap and me in front of a pond and a flag. Fridays with Dad. The end. Love, Wes. Christmas 2026." },
    ],
  },
  {
    id: "rcd", course: "Royal County Down",
    shots: [
      { file: "ending-rcd-picture.png", caption: ["Royal County Down", "The links"], alt: "The Royal County Down picture: a green among the dunes and the gorse, a bunker in front, the mountains and the sea behind" },
      { file: "ending-rcd-3.png", caption: ["Royal County Down", "Dad, page 1"], alt: "The links at Royal County Down. Dad: Remember what my caddie said?" },
      { file: "ending-rcd-4.png", caption: ["Royal County Down", "Dad, page 2"], alt: "The links at Royal County Down. Dad: \"Leave her lie, laddie. She's dead.\"" },
    ],
  },
  {
    id: "sawgrass", course: "TPC Sawgrass",
    shots: [
      { file: "ending-sawgrass-3.png", caption: ["TPC Sawgrass", "Dad, page 1"], alt: "Four golfers arm in arm in front of the clubhouse at TPC Sawgrass. Dad: Remember playing here with Len Mattiace?" },
      { file: "ending-sawgrass-4.png", caption: ["TPC Sawgrass", "Dad, page 2"], alt: "The four golfers at TPC Sawgrass. Dad: Your shoes fell apart and he drove you to the" },
      { file: "ending-sawgrass-5.png", caption: ["TPC Sawgrass", "Dad, page 3"], alt: "The four golfers at TPC Sawgrass. Dad: cart barn to cut them up." },
      { file: "ending-sawgrass-6.png", caption: ["TPC Sawgrass", "Dad, page 4"], alt: "The four golfers at TPC Sawgrass. Dad: Josh and I are still laughing." },
    ],
  },
  {
    id: "pebble", course: "Pebble Beach",
    shots: [
      { file: "ending-pebble-picture.png", caption: ["Pebble Beach", "The picture"], alt: "The Pebble Beach picture: a young Dad in a red shirt with Mom and a small child, cypresses, a green and the sea behind them" },
      { file: "ending-pebble-3.png", caption: ["Pebble Beach", "Dad, page 1"], alt: "The family at Pebble Beach. Dad: I played here all the time in the 70s." },
      { file: "ending-pebble-4.png", caption: ["Pebble Beach", "Dad, page 2"], alt: "The family at Pebble Beach. Dad: That was California. Mom, me, and" },
      { file: "ending-pebble-5.png", caption: ["Pebble Beach", "Dad, page 3"], alt: "The family at Pebble Beach. Dad: In '79 your sister Amber." },
    ],
  },
];

const HOOD: [string, string][] = [
  ['The machine', 'An 8-bit processor at up to 8 MHz, 32 KB of working memory and 16 KB of video memory. The screen is 160 by 144 pixels, and each 8 by 8 tile of it gets four colours from one of eight palettes.'],
  ['Rules in plain C', 'The golf (shots, putts, wind, lies, scoring and the save) is plain C with no hardware in it and no floating point, only whole numbers. The same files also compile on a Mac, so tests and bots can play it there.'],
  ['Courses from maps', "Each hole starts as OpenStreetMap's outline of the real one, laid out at one pixel to the yard, with the tees placed so it measures its card yardage. Hand corrections live in files of their own, so a rebuild never loses them."],
  ['Pictures', "The faces started as pixel-art portraits made with an AI image generator from family photos. The game's own converter then reduces every picture to what the screen can show: four colours to a tile."],
  ['The handwriting', "The names and scores on the scorecard come from scans of our 2025 cards. The names are traced stroke by stroke so the game can write them in, and the digits are redrawn after Dad's own."],
  ['Music written as text', 'The music is all original, written as text in a small composing language and turned into data by the build. The game plays it with a player written in assembly, so it costs almost nothing in the busiest frames.'],
  ['Saving', 'The cartridge has a 32 KB battery save, kept in two copies with checksums, so a bad copy is restored from the good one. A round in progress is saved after every hole, so he can switch off halfway round.'],
  ['Bots play every hole', 'A bot built from the same C plays thousands of rounds to set how hard it is: Dad as he is today averages about 80 on Casual, as he did on his real 2025 cards. Before a build counts, a sweep plays every golfer through 18 holes on all four courses from the title screen, with real button presses.'],
  ['Tested without a screen', 'Other tests boot the real game headless in PyBoy and SameBoy, press its buttons, read its memory and take screenshots. A soak run mashes the buttons and cuts the power mid-save for 40 hours of game time, checking every frame.'],
  ['Checked on the real thing', 'The cartridge plays on two ModRetro Chromatics, keeps its save through a power-off and picks up a round where it was left. An earlier build also ran on an Analogue Pocket.'],
];

const HOOD_SHOTS: Shot[] = [
  {
    file: 'hole-card-marsh.png', caption: ['Hole card', 'Marsh Landing 3'],
    alt: 'The hole card for Marsh Landing 3, par 4, stroke index 1: the hole from above with its lake, a picture of the hole, yardages from three tees with the white 348 picked out, and the fact: Rated the hardest hole on the course.',
  },
  { file: 'round-length.png', caption: ['Round', '18 holes or nine'], alt: 'The round page: 18 holes, The Bard Invitational, picked, or the front 9 or the back 9' },
];

const BUILT_WITH = ['C', 'GBDK-2020', 'PyBoy', 'SameBoy', 'Python', 'OpenStreetMap'];

export default function FridaysWithDadPage() {
  // Prints take their tilt and tape by position, counting down the page, like the homepage's tiles.
  const erasAt = PRESENT.length;
  const coursesAt = erasAt + ERAS.length;
  const waysAt = coursesAt + COURSES.length;
  const keptAt = waysAt + WAYS.length;
  const endingsAt = keptAt + KEPT.length;
  const hoodAt = endingsAt + ENDINGS.reduce((n, e) => n + e.shots.length, 0);

  return (
    <>
      <Nav theme />
      <main className="wb wb-page gm">
        <div className="wrap">
          <section className="hero" aria-label="Fridays with Dad">
            <div className="hero-text">
              <div className="eyebrow">Games I&apos;ve made · Game Boy Color · 2026</div>
              <h1 className="name">Fridays with Dad</h1>
              <p className="lede">
                A golf game I made for my dad for Christmas. He and I play our home course on Fridays, so I put the
                course, the two of us and our real scorecards on a Game Boy Color cartridge.
              </p>
            </div>
            {/* The trailer keeps its sound (the game's own music), so it never plays by itself. Cut from the Game Boy
                Color's screen, it is 10:9 (960x864). */}
            <Print
              className="gm-trailer gbc"
              tilt={0}
              tapes={[{ left: '41%', top: '-10px', width: '100px', angle: '-4deg' }]}
              caption={
                <>
                  <span>Trailer</span>
                  <span>{TRAILER_LENGTH}</span>
                </>
              }
            >
              <video controls playsInline preload="metadata" poster={`${DIR}/poster.png`} width={960} height={864} aria-label="Fridays with Dad trailer">
                <source src={`${DIR}/trailer.mp4`} type="video/mp4" />
              </video>
            </Print>
          </section>

          <div className="stats">
            <div>
              <div className="k">Runs on</div>
              <div className="n">Game Boy Color</div>
              <div className="l">played on a ModRetro Chromatic</div>
            </div>
            <div>
              <div className="k">Screen</div>
              <div className="n">160 × 144</div>
              <div className="l">pixels, four colours to each 8 by 8 tile</div>
            </div>
            <div>
              <div className="k">Courses</div>
              <div className="n">Four</div>
              <div className="l">72 holes laid out from maps of the real courses</div>
            </div>
            <div>
              <div className="k">Cartridge</div>
              <div className="n">2 MB</div>
              <div className="l">with a battery save for rounds and records</div>
            </div>
          </div>

          <Section id="present-h" title="The present">
            <p className="gnote">
              My dad was a scratch golfer in his forties and has had six holes in one at Marsh Landing, our home
              course. He is in his seventies now and plays less than he used to, but we still go out on Fridays. This
              is those rounds on a cartridge. There are two golfers, Dad at four ages and me: he picks one and plays
              alone or with the other as his partner. Pick Dad as he is today and Mom tells him to put a hat on before he tees off, and at Marsh
              Landing she meets him during the round with a choice of drinks.
            </p>
            <div className="gm-grid">
              {PRESENT.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={i} />
              ))}
            </div>
          </Section>

          <Section id="eras-h" title="Dad through the years">
            <p className="gnote">
              Dad is playable at four ages, each with its own portrait: in the 1970s, when he lived in California; in
              his forties, at scratch; in his fifties and sixties; and today. From his forties on, his power falls with
              age while his accuracy, short game and putting rise. The 1970s play with his forties&apos; numbers.
            </p>
            <div className="gm-grid four">
              {ERAS.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={erasAt + i} />
              ))}
            </div>
          </Section>

          <Section id="courses-h" title="Four courses">
            <p className="gnote">
              Every hole is laid out from a map of the real course, with its real par and yardages. Marsh Landing is
              home. Royal County Down is Dad&apos;s favourite. He and I have played the Stadium Course at TPC Sawgrass
              together, and he played Pebble Beach all the time in the 1970s.
            </p>
            <div className="gm-grid four">
              {COURSES.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={coursesAt + i} />
              ))}
            </div>
          </Section>

          <Section id="plays-h" title="How it plays">
            <div className="gm-grid">
              {WAYS.map((w, i) => (
                <article className="gm-way" key={w.file}>
                  <ShotPrint shot={w} at={waysAt + i} />
                  <h3>{w.name}</h3>
                  <p>{w.line}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="kept-h" title="Things we kept">
            <p className="gnote">
              The cartridge holds our nine real scorecards from 2025 as Memories: the newest is open from the start,
              and each of the others opens when you beat its best score over 18 at Marsh Landing. The Trophy Case has
              his 1998 club championship trophy and keepsakes from his holes in one, and a shelf of trophies won in
              the game that fills up as you play. Records keeps the best scores on every course and recent rounds as
              full scorecards.
            </p>
            <div className="gm-grid">
              {KEPT.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={keptAt + i} />
              ))}
            </div>
          </Section>

          <Section id="endings-h" title="Four endings">
            <p className="gnote">
              The first time you finish 18 holes, the game ends: a sunset, For Dad, I love you, and me asking whether
              he wants to go get lunch. Say yes and the ending turns to the course you just played, with a picture and
              a few lines from Dad, each from a real story. Only that one plays by itself. After it, Options gains Watch
              ending, which plays the ending of whichever course is picked, so the other three are there to be found.
              The sunset and the last page are the same at every course.
            </p>
            {ENDINGS.map((e, j) => (
              <section className="gm-ending" key={e.id} aria-labelledby={`end-${e.id}`}>
                <h3 id={`end-${e.id}`}>{e.course}</h3>
                <div className="gm-grid four">
                  {e.shots.map((s, i) => (
                    <ShotPrint key={s.file} shot={s} at={endingsAt + ENDINGS.slice(0, j).reduce((n, x) => n + x.shots.length, 0) + i} />
                  ))}
                </div>
              </section>
            ))}
          </Section>

          <Section id="hood-h" title="Under the hood">
            <p className="gnote">
              The Game Boy Color came out in 1998. Everything here has to fit what it can do.
            </p>
            <div className="gm-hood">
              <dl className="gm-dl">
                {HOOD.map(([term, text]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <div className="gm-hood-shots">
                {HOOD_SHOTS.map((s, i) => (
                  <ShotPrint key={s.file} shot={s} at={hoodAt + i} />
                ))}
              </div>
            </div>
          </Section>

          <Section id="built-h" title="How it was built">
            <p className="gnote">
              I built it with Claude Code. One model made the design decisions and reviewed the work, and others wrote
              the engine, built the courses from the maps, converted the art and sound, and wrote the tests. I chose
              what went in, supplied the scorecards, the photos and the stories, decided how hard it should be, and
              played the builds on the real hardware.
            </p>
            <div className="gm-built">
              <div className="act-h">Built with</div>
              <div className="chips">
                {BUILT_WITH.map((c) => (
                  <span className="chip" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Section>

          <aside className="card gm-note" aria-labelledby="note-h">
            <h2 id="note-h">One cartridge</h2>
            <p>Fridays with Dad is a present for my dad. There is one cartridge, and no ROM or code here.</p>
            <a className="go" href="/#games">
              Back to the homepage
            </a>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
