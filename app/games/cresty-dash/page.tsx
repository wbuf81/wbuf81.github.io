import type { Metadata } from 'next';
import { Nav } from '../../components/Nav';
import Footer from '../../components/Footer';
import Print from '../../components/home/Print';
import { ShotPrint as GameShot, Section, type Shot } from '../shared';
import '../games.css';

/*
 * Cresty Dash, a jumping game Wes made for his nephew Dash for Christmas 2026, on a Game Boy Color cartridge
 * (spec: docs/superpowers/specs/2026-12-26-cresty-dash-page-design.md).
 *
 * UNLINKED until Wes has given Dash the cartridge (Wes, 26 Dec 2026: "make it unlinked for now, well link it on the main
 * page after i give it to him for christmas"). __tests__/cresty-dash.test.tsx holds it; the spec says how to publish it.
 *
 * A page about the game, not the game: no ROM, no download, no link to the private project. There are children in it, so
 * first names only, no ages, and nothing that says where anyone lives or goes. Every number was checked against the
 * game's code on 26 Dec 2026; if the game changes, recheck rather than trust the page.
 */

const DESCRIPTION = 'A jumping game I made for my nephew Dash for Christmas, on a Game Boy Color cartridge: how it plays and how it was made.';
const CARD = { url: '/og-cresty-dash.png', width: 1200, height: 630, alt: 'The Cresty Dash title screen' };

export const metadata: Metadata = {
  title: 'Cresty Dash · Wesley Bard',
  description: DESCRIPTION,
  // A child route's openGraph replaces the parent's images, so the page names its own card.
  openGraph: { title: 'Cresty Dash · Wesley Bard', description: DESCRIPTION, url: '/games/cresty-dash', images: [CARD] },
  twitter: { card: 'summary_large_image', title: 'Cresty Dash · Wesley Bard', description: DESCRIPTION, images: [CARD.url] },
  robots: { index: false, follow: false },
};

const DIR = '/games/cresty-dash';

/** The trailer print's caption, right-hand side: its length. Set it whenever a new cut is copied in. */
const TRAILER_LENGTH = '63 seconds, with sound';

// Every picture here is the Game Boy Color's 160x144 at 4x.
function ShotPrint({ shot, at }: { shot: Shot; at: number }) {
  return <GameShot shot={shot} at={at} dir={DIR} gbc />;
}

const PRESENT: Shot[] = [
  { file: 'gift-closed.png', caption: ['Switch it on', 'A present'], alt: 'To: Dash, from: Uncle Wes. A giant red present in the snow, two eyes peeking out from under the lid. Tap A!' },
  { file: 'gift-open.png', caption: ['Tap A', 'It opens'], alt: 'Merry Christmas Dash! 2026. The present has burst open and Cresty the gecko is jumping out in a Santa hat.' },
  { file: 'letter-any-game.png', caption: ['The letter', 'Page 1'], alt: 'Dash and me in pixel art with a glowing purple handheld between us: This cartridge can be any game you and Uncle Wes can make together!' },
  { file: 'letter-imagine.png', caption: ['The letter', 'Page 2'], alt: 'The same picture: If you can imagine it, we can build it!' },
  { file: 'letter-first-one.png', caption: ['The letter', 'Page 3'], alt: 'The same picture: We already made your first one. Ready?' },
  { file: 'title.png', caption: ['Title screen', 'Cresty Dash'], alt: 'The Cresty Dash title screen: a grey and white crested gecko in a Santa hat leaping over snow and icicles between two Christmas trees' },
];

const WAYS: (Shot & { name: string; line: string })[] = [
  {
    file: 'play-jump.png', name: 'Jump', caption: ['Level 1', 'Jingle Jump'],
    line: 'Cresty runs by himself and A jumps. One jump lasts one beat of the music, and the levels are laid out on the beat. Anything bright red with a face hurts.',
    alt: 'Cresty in mid-jump over a red cone with a face, a gold star above it',
  },
  {
    file: 'play-pad.png', name: 'Gold pads', caption: ['Level 1', 'Boing'],
    line: 'Run onto a gold pad and it throws him high over whatever comes next. No button needed.',
    alt: 'Cresty upside down in the air, thrown up by a gold pad over two red cones, with a star beside him',
  },
  {
    file: 'play-sleigh.png', name: 'The sleigh', caption: ['Level 1', 'Hold A to climb'],
    line: 'Part of the way through, he gets a sleigh. Hold A to go up, let go to come down.',
    alt: 'Cresty flying a red sleigh towards a hanging block of blue ice',
  },
  {
    file: 'play-ceiling.png', name: 'The ceiling', caption: ['Level 2', 'Carol Caves'],
    line: 'A gate with an arrow flips gravity. He runs along the ceiling, and a jump goes down.',
    alt: 'Cresty running upside down along a purple ice ceiling towards a hanging red cone, a star below him',
  },
  {
    file: 'play-ring.png', name: 'Gold rings', caption: ['Level 2', 'Jump, then tap again'],
    line: 'Three cones are too wide for one jump. The ring over them gives a second one, for a tap of A in the air.',
    alt: 'Cresty reaching a gold ring marked A above three red cones. Tap A again in ring!',
  },
  {
    file: 'play-level-3.png', name: 'Faster', caption: ['Level 3', 'Frostbite'],
    line: 'The last level has all of it, and runs a fifth faster than the other two.',
    alt: 'Cresty in his sleigh above a two-high block of green ice with snow on top, heading for a star',
  },
  {
    file: 'play-crash.png', name: 'Crashing', caption: ['Level 1', 'New best'],
    line: 'A crash starts the level again at once. The game counts the tries and keeps the furthest he has got.',
    alt: 'Cresty upside down over a red cone in a puff of gold stars, his tail flying off: 11%, new best!',
  },
  {
    file: 'practice-flag.png', name: 'Practice', caption: ['Practice', 'A flag'],
    line: 'Practice mode puts flags along the way, and a crash goes back to the last one.',
    alt: 'Practice mode: Cresty running past a candy cane and a present towards a small white flag',
  },
  {
    file: 'play-pickle.png', name: 'Find Pickle', caption: ['Level 1', 'Pickle Needle Noodle'],
    line: "Dash's elf on the shelf hides once in every level, in one of three places. Finding him in all three opens a secret colour.",
    alt: 'Pickle Needle Noodle, a tiny elf in red, floating just in front of the sleigh',
  },
];

const FAMILY: Shot[] = [
  { file: 'win.png', caption: ['You did it', 'The cousins'], alt: 'You did it! Only 1 try!! New: Lime! Dash’s cousins Harrison and Jeffrey cheering under fireworks, with Cresty in front and Pickle on Jeffrey’s shoulder' },
  { file: 'leaderboard.png', caption: ['Leaderboard', 'Scores made up'], alt: 'The leaderboard for Jingle Jump, fewest tries first, with stars: Harrison 4, Dash 6, Uncle Wes 9, Jeffrey 11, Nana 30' },
  { file: 'color-lime.png', caption: ['Colours', 'Lime'], alt: 'The menu with Lime picked, Pickle beside the level he was found in, and a green Cresty running along the bottom' },
  { file: 'color-gold.png', caption: ['Colours', 'Gold, 9 stars'], alt: 'The menu with Gold picked, Pickle beside the level he was found in, and a gold Cresty running along the bottom' },
];

const IDEAS: Shot[] = [
  { file: 'ideas-reels.png', caption: ['Idea Machine', 'Spinning'], alt: 'The Idea Machine: Dash, at the zoo, shoots hoops! Press A to stop!' },
  { file: 'ideas-result.png', caption: ['Idea Machine', 'An idea'], alt: 'The Idea Machine has stopped: Dash in a monster truck races rocket karts! Cresty and Pickle cheer below.' },
];

const PICTURES: Shot[] = [
  { file: 'title-drawn.png', caption: ['The title', 'Generated'], alt: 'The title picture from the image generator: Cresty leaping over the snow, with empty night sky above him' },
  { file: 'title.png', caption: ['The title', 'In the game'], alt: 'The same picture as the game shows it, with the Cresty Dash lettering in the sky' },
];

// Level 1's second gold pad (PADSTAR in the game's tools/levels.py): four beats, three columns each.
const LEVEL = ['............', '............', '.......*....', '............', '....p^^.....', 'GGGGGGGGGGGG'];

const HOOD: [string, string][] = [
  ['The machine', 'An 8-bit processor at up to 8 MHz and a screen of 160 by 144 pixels, drawn from 8 by 8 tiles. Each tile gets four colours from one of eight palettes.'],
  ['The music', 'Old carols as fast chiptunes: Jingle Bells, Carol of the Bells and God Rest Ye Merry for the levels, Deck the Halls for the menu. They are written as text and turned into data by the build.'],
  ['One beat, one jump', 'Levels 1 and 2 run at about 149 beats a minute, level 3 at 179. In all three a jump on the flat takes exactly one beat and covers three blocks.'],
  ['Rules in plain C', 'Running, jumping, flying and crashing are plain C with no floating point. The same file also compiles on a Mac, where a checker plays it.'],
  ['Every level can be finished', 'The checker looks ahead for a way through each level, from the start and from every practice flag. It also runs onto every gold pad and takes every ring.'],
  ['Checked for real thumbs', 'Another player presses each button a little early or late, as people do. The spots where it crashed too often were made easier.'],
  ['Tested without a screen', 'The finished game is played from start to end in two emulators, PyBoy and SameBoy, with real button presses, and one test just mashes the buttons.'],
  ['Saving', 'Stars, colours and the leaderboard are kept on the cartridge by a battery. The stars and colours are kept twice, so a bad copy can be replaced by the good one.'],
];

// The jump links under the facts strip: each section's heading id and a short name for it.
const SECTIONS: [string, string][] = [
  ['present-h', 'The present'],
  ['plays-h', 'How it plays'],
  ['family-h', 'Who is in it'],
  ['ideas-h', 'The Idea Machine'],
  ['made-h', 'How we made it'],
  ['hood-h', 'Under the hood'],
];

const BUILT_WITH = ['C', 'GBDK-2020', 'Python', 'PyBoy', 'SameBoy', 'Gemini', 'Claude Code'];

export default function CrestyDashPage() {
  // Prints take their tilt and tape by position, counting down the page, like the homepage's tiles.
  const waysAt = PRESENT.length;
  const familyAt = waysAt + WAYS.length;
  const ideasAt = familyAt + FAMILY.length;
  const picturesAt = ideasAt + IDEAS.length;

  return (
    <>
      <Nav theme />
      <main className="wb wb-page gm">
        <div className="wrap">
          <section className="hero" aria-label="Cresty Dash">
            <div className="hero-text">
              <div className="eyebrow">Games I&apos;ve made · Game Boy Color · 2026</div>
              <h1 className="name">Cresty Dash</h1>
              <p className="lede">
                A game I made for my nephew Dash for Christmas, starring a crested gecko in a Santa hat. It comes on a
                cartridge that can be any game he and I make together, and this is the first one.
              </p>
            </div>
            {/* The trailer keeps its sound (the game's own music), so it never plays by itself. It is 10:9 (960x864). */}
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
              <video controls playsInline preload="metadata" poster={`${DIR}/poster.png`} width={960} height={864} aria-label="Cresty Dash trailer">
                <source src={`${DIR}/trailer.mp4`} type="video/mp4" />
              </video>
            </Print>
          </section>

          <div className="stats">
            <div>
              <div className="k">Runs on</div>
              <div className="n">Game Boy Color</div>
              <div className="l">made for a ModRetro Chromatic</div>
            </div>
            <div>
              <div className="k">Buttons</div>
              <div className="n">One</div>
              <div className="l">A jumps, flies and opens the present</div>
            </div>
            <div>
              <div className="k">Levels</div>
              <div className="n">Three</div>
              <div className="l">40 to 50 seconds each, if nothing goes wrong</div>
            </div>
            <div>
              <div className="k">Cartridge</div>
              <div className="n">2 MB</div>
              <div className="l">with a battery save for stars and scores</div>
            </div>
          </div>

          <nav className="gm-toc" aria-label="On this page">
            {SECTIONS.map(([id, name]) => (
              <a key={id} href={`#${id}`}>
                {name}
              </a>
            ))}
          </nav>

          <Section id="present-h" title="The present">
            <p className="gnote">
              The game starts as a wrapped present with Dash&apos;s name on it, every time it is switched on. He taps A
              and Cresty bursts out. Then comes a short letter, which is the real present: the cartridge can be loaded
              again, so when we think of the next game, it can go on there too.
            </p>
            <div className="gm-grid">
              {PRESENT.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={i} />
              ))}
            </div>
          </Section>

          <Section id="plays-h" title="How it plays">
            <p className="gnote">
              It is a running and jumping game in the style of Geometry Dash. There are three stars to catch in each
              level, and a new trick or two as it goes along.
            </p>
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

          <Section id="family-h" title="Who is in it">
            <p className="gnote">
              Dash&apos;s cousins Harrison and Jeffrey cheer when he finishes a level. The leaderboard keeps the five
              best on each level, fewest tries first, and has the family&apos;s names ready to pick. Stars open new
              colours for Cresty: there are seven, counting the one Pickle is hiding.
            </p>
            <div className="gm-grid four">
              {FAMILY.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={familyAt + i} />
              ))}
            </div>
          </Section>

          <Section id="ideas-h" title="The Idea Machine">
            <p className="gnote">
              For choosing the next game, there is a machine in the menu. It spins three reels, who, where and what,
              with 28 choices on each, and stops on a game we could make. That is 21,952 ideas, and people Dash knows
              turn up in a lot of them.
            </p>
            <div className="gm-grid">
              {IDEAS.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={ideasAt + i} />
              ))}
            </div>
          </Section>

          <Section id="made-h" title="How we made it">
            <p className="gnote">
              I made it with Claude Code. I said what I wanted in it, made the pictures, and played the builds. Claude
              wrote the code, the music and the levels, drew the small sprites, cut the trailer, and wrote the tests.
            </p>

            <h3 className="gm-h3">The pictures</h3>
            <p className="gnote">
              The five full-screen pictures started in an AI image generator, Gemini, from prompts Claude wrote. A
              converter then brings each one down to 160 by 144 pixels and picks the palettes, four colours to a tile.
              The lettering goes on last.
            </p>
            <div className="gm-grid">
              {PICTURES.map((s, i) => (
                <ShotPrint key={s.caption[1]} shot={s} at={picturesAt + i} />
              ))}
            </div>

            <h3 className="gm-h3">The levels</h3>
            <p className="gnote">
              Levels are typed. Each letter is one block, and three across is one beat of the song. This is the second
              gold pad in level 1: G is the ground, p the pad, ^ a cone and * the star.
            </p>
            <pre className="gm-level" role="img" aria-label="Four beats of level 1 as text: a row of ground, a gold pad and two cones on it, and a star in the air above them">
              {LEVEL.join('\n')}
            </pre>

            <h3 className="gm-h3">Playing it</h3>
            <p className="gnote">
              The checker said every level could be finished, and it was right. Then I played it, and the first gold pad
              killed me every time. The checker always jumped over it. I ran onto it, as anyone would, and it dropped me
              on the cones. The pads were fixed and the checker now runs onto every one.
            </p>
            <p className="gnote">
              The rings were too strict as well, so now a tap a little early or late still counts. After that, AI agents
              played it from screenshots alone, as if they had never seen it, and wrote down what confused them.
              Some of the hints along the bottom of the screen come from that.
            </p>
          </Section>

          <Section id="hood-h" title="Under the hood">
            <dl className="gm-dl">
              {HOOD.map(([term, text]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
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
            <p>Cresty Dash is a present for my nephew. There is one cartridge, and no ROM or code here.</p>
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
