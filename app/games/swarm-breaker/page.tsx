import type { Metadata } from 'next';
import { Nav } from '../../components/Nav';
import Footer from '../../components/Footer';
import Print from '../../components/home/Print';
import { ShotPrint as GameShot, Section, type Shot } from '../shared';
import '../games.css';

/*
 * Swarm Breaker: Bard Edition, a tower defense game for the Game Boy Color starring Wes's family and their dog
 * (spec: docs/superpowers/specs/2026-12-30-swarm-breaker-page-design.md).
 *
 * UNLINKED until Wes says to publish it; __tests__/swarm-breaker.test.tsx holds that and the spec says how.
 *
 * A page about the game, not the game: no ROM, no download, no link to the private project. There are children in it, so
 * first names only, no ages, nothing that says where anyone lives or goes, and never the photo the characters came from.
 * Every number was checked against the game on 30 Dec 2026; if the game changes, recheck rather than trust the page.
 */

const NAME = 'Swarm Breaker: Bard Edition';
const DESCRIPTION = 'A tower defense game for the Game Boy Color, starring my family and our dog Daisy: how it plays, all the art, and how it was made.';
const CARD = { url: '/og-swarm-breaker.png', width: 1200, height: 630, alt: 'The Swarm Breaker: Bard Edition title screen' };

export const metadata: Metadata = {
  title: `${NAME} · Wesley Bard`,
  description: DESCRIPTION,
  // A child route's openGraph replaces the parent's images, so the page names its own card.
  openGraph: { title: `${NAME} · Wesley Bard`, description: DESCRIPTION, url: '/games/swarm-breaker', images: [CARD] },
  twitter: { card: 'summary_large_image', title: `${NAME} · Wesley Bard`, description: DESCRIPTION, images: [CARD.url] },
  robots: { index: false, follow: false },
};

const DIR = '/games/swarm-breaker';

/** The trailer print's caption, right-hand side: its length. Set it whenever a new cut is copied in. */
const TRAILER_LENGTH = '60 seconds, with sound';

// Every picture here is the Game Boy Color's 160x144 at 4x.
function ShotPrint({ shot, at }: { shot: Shot; at: number }) {
  return <GameShot shot={shot} at={at} dir={DIR} gbc />;
}

const STORY: Shot[] = [
  { file: 'intro-planet.png', caption: ['Shot 1', 'The frontier'], alt: 'A blue and orange dropship over a green planet at sunrise. The frontier: a home for five.' },
  { file: 'intro-cockpit.png', caption: ['Shot 2', 'Daisy Squad'], alt: 'The four of us in the cockpit in orange headsets, with Daisy’s paws up on the dashboard. Daisy Squad, best crew in space.' },
  { file: 'intro-daisy-alert.png', caption: ['Shot 3', 'Daisy knows'], alt: 'Daisy growling, close up, on red speed lines. Daisy? What is it, girl?' },
  { file: 'intro-hive.png', caption: ['Shot 4', 'The Chitter'], alt: 'A purple hive with a glowing mouth bursting out of a meadow, small purple bugs pouring from it. The Chitter! They are hungry!' },
  { file: 'intro-button.png', caption: ['Shot 5', 'The button'], alt: 'Jeffrey and Harrison slamming a big red button together. Hit the button!' },
  { file: 'intro-hero.png', caption: ['Shot 6', 'Break the swarm'], alt: 'The four of us and Daisy in front of lit towers under an orange sky. Daisy Squad, break the swarm!' },
];

const CREW: Shot[] = [
  { file: 'intro-wes.png', caption: ['Wes', 'The commander'], alt: 'Wes in glasses and an orange headset on blue speed lines' },
  { file: 'intro-carrie.png', caption: ['Carrie', 'The pilot'], alt: 'Carrie in an orange headset on pink speed lines' },
  { file: 'intro-jeffrey.png', caption: ['Jeffrey', 'The tower ace'], alt: 'Jeffrey in an orange headset on orange speed lines' },
  { file: 'intro-harrison.png', caption: ['Harrison', 'The big brain'], alt: 'Harrison in an orange headset on green speed lines' },
  { file: 'intro-daisy.png', caption: ['Daisy', 'The good girl'], alt: 'Daisy, a Bernese mountain dog in a blue and orange bandana, on red speed lines' },
];

const PLAY: (Shot & { name: string; line: string })[] = [
  {
    file: 'build.png', name: 'Build', caption: ['Map 1', 'Picking a tower'],
    line: 'Bugs come out of the hive and follow the road to your base. You build towers on the pads beside it, and every bug you stop pays for the next one.',
    alt: 'The first map with the build menu open on a pad: Lancer, big blasts, 120 credits. White dots mark the road the tower would cover.',
  },
  {
    file: 'path.png', name: 'Choose a path', caption: ['Map 1', 'Pick a way'],
    line: 'A tower’s last upgrade is a choice. One way is plain power. The other changes how it works: faster shots, a wider flame, venom, or a stronger slow.',
    alt: 'The first map with an Arc Coil selected: pick a way, two upgrades at 90 credits each',
  },
  {
    file: 'storm-2.png', name: 'Call the storm', caption: ['Map 7', 'B button'],
    line: 'Once a wave, B brings lightning down on every bug on the map. The whole picture goes dark and bends like water.',
    alt: 'Cinder Works gone dark, with white lightning striking the bugs on the road',
  },
  {
    file: 'broodmother.png', name: 'Bosses', caption: ['Map 10', 'The Broodmother'],
    line: 'Every map ends with a boss. A Queen guards the first five, and the Broodmother has the rest.',
    alt: 'The Broodmother, much bigger than the other bugs, crawling along the road of the last map',
  },
  {
    file: 'atlas.png', name: 'Ten maps', caption: ['The atlas', '24 of 30 stars'],
    line: 'The road crosses ten regions. The first map is easy on purpose, and each one after it adds something new. There are three stars to win on each.',
    alt: 'The atlas: ten regions joined by a road, with flags and stars on the maps already won',
  },
  {
    file: 'briefing.png', name: 'Threat levels', caption: ['Briefing', 'Hive Gate'],
    line: 'Recruit, Veteran and Warlord. Stars also open relics, small bonuses you can take into a battle, and winning the last map opens Survival.',
    alt: 'The briefing for Hive Gate: everything comes, use all you know. Six kinds of bug are listed.',
  },
];

const MAPS: [string, string, string][] = [
  ['Landing Bend', 'A green valley and one road. The easy one.', 'Wes: rough landing'],
  ['Reed Flats', 'A marsh. The fast bugs start here.', 'Carrie: it stares.'],
  ['Amber Mesa', 'Desert, bones and an oil pump. Armored bugs.', 'Daisy wants a bone'],
  ['Frost Shelf', 'Snow, with a crashed ship. The first flyers.', 'Harrison: snowman!'],
  ['Spore Woods', 'A mushroom forest with two ways in.', 'Carrie: no snacks!'],
  ['Relay Ridge', 'The road crosses over itself.', 'Wes: it still hums'],
  ['Cinder Works', 'Lava and furnaces. Fast and armored together.', 'Jeffrey: hot! Hot!'],
  ['Glass Lake', 'Ice, crystals and two roads that cross.', 'Daisy growls at it'],
  ['Night Yard', 'A shipyard after dark, full of flyers.', 'Jeffrey: dibs!'],
  ['Hive Gate', 'Three roads and everything at once.', 'Wes: together now.'],
];

const MOMENTS: Shot[] = [
  { file: 'title.png', caption: ['Title screen', 'Bard Edition'], alt: 'The title screen: Swarm Breaker, Bard Edition, over soldiers on a wall watching a swarm come down a road at sunset' },
  { file: 'scene-boss.png', caption: ['Before the last boss', 'The Broodmother'], alt: 'A giant purple insect with red eyes rising over a burning base. The Broodmother is awake. Hold on!' },
  { file: 'victory.png', caption: ['The ending', 'The hive is broken'], alt: 'Soldiers cheering on a wall as the hive burns in the distance. The hive is broken. Good girl, Daisy!' },
  { file: 'scene-defeat.png', caption: ['Losing', 'Daisy says again'], alt: 'The base in ruins with glowing pink growths. The base is lost. Daisy says: again!' },
  { file: 'scene-survival.png', caption: ['Survival', 'Hold the line'], alt: 'A lone fortress at night with green lightning and a sea of bugs around it. Survival: hold the line!' },
  { file: 'result.png', caption: ['A map won', 'Three stars'], alt: 'Map clear, three stars, with a relic and Survival unlocked' },
];

const SPRITES: Shot[] = [
  { file: 'towers.png', caption: ['Towers', 'Four kinds'], alt: 'Sixteen small tower drawings in four rows: orange Autoguns, red Scorchers, steel Lancers and cyan Arc Coils, each at its first two levels and its two last upgrades' },
  { file: 'swarm.png', caption: ['The Chitter', 'Six kinds'], alt: 'The six bugs: Skitter, Dasher, Husk, Drifter, Queen and Broodmother' },
];

const PICTURES: Shot[] = [
  { file: 'drawn-intro2.png', caption: ['The cockpit', 'Generated'], alt: 'The cockpit picture as the image generator drew it' },
  { file: 'intro-cockpit.png', caption: ['The cockpit', 'In the game'], alt: 'The same picture on the Game Boy Color, with its caption' },
  { file: 'drawn-intro3.png', caption: ['Daisy', 'Generated'], alt: 'Daisy growling, as the image generator drew her' },
  { file: 'intro-daisy-alert.png', caption: ['Daisy', 'In the game'], alt: 'The same picture on the Game Boy Color, with its caption' },
];

const HOOD: [string, string][] = [
  ['Over a thousand colors', 'The console normally shows 32 background colors at once. For the big pictures the game swaps the colors again on every line of the screen, while it is being drawn.'],
  ['The music', 'Nine original songs in the console’s own sound chip: themes for building, battle and the bosses, plus the title, the briefing, the win and the loss.'],
  ['Forty sprites', 'The console can show 40 small sprites, ten on a line. Bugs, shots and explosions share them, so the game decides on each frame what matters most.'],
  ['The bending screen', 'The storm moves every line of the picture sideways by a different amount, sixty times a second.'],
  ['Maps that change', 'Grass sways in gusts. Purple creep spreads from the hive as the waves go by, and a boss’s explosion breaks the scenery near it.'],
  ['Saving', 'Stars, settings and an unfinished battle are kept on the cartridge by a battery. They are kept twice, so losing power while saving can’t wipe them.'],
  ['Tested by playing', 'Scripted players fight the maps in two emulators, PyBoy and SameBoy, and other tests press buttons at random for hours of game time.'],
  ['The trailer', 'It is recorded from the game, with its own sound, and cut to the beat of its songs.'],
];

// The jump links under the facts strip: each section's heading id and a short name for it.
const SECTIONS: [string, string][] = [
  ['story-h', 'The story'],
  ['plays-h', 'How it plays'],
  ['maps-h', 'The ten maps'],
  ['art-h', 'More art'],
  ['made-h', 'How we made it'],
  ['hood-h', 'Under the hood'],
];

const BUILT_WITH = ['C', 'Assembly', 'GBDK-2020', 'Python', 'PyBoy', 'SameBoy', 'Gemini', 'Claude Code'];

export default function SwarmBreakerPage() {
  // Prints take their tilt and tape by position, counting down the page, like the homepage's tiles.
  const crewAt = STORY.length;
  const playAt = crewAt + CREW.length;
  const mapsAt = playAt + PLAY.length;
  const momentsAt = mapsAt + MAPS.length * 2;
  const spritesAt = momentsAt + MOMENTS.length;
  const picturesAt = spritesAt + SPRITES.length;

  return (
    <>
      <Nav theme />
      <main className="wb wb-page gm">
        <div className="wrap">
          <section className="hero" aria-label={NAME}>
            <div className="hero-text">
              <div className="eyebrow">Games I&apos;ve made · Game Boy Color · 2026</div>
              <h1 className="name">{NAME}</h1>
              <p className="lede">
                A tower defense game starring the four of us and our dog Daisy. We land on a quiet planet, Daisy starts to
                growl, and the ground opens up.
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
              <video controls playsInline preload="metadata" poster={`${DIR}/poster.png`} width={960} height={864} aria-label={`${NAME} trailer`}>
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
              <div className="k">Maps</div>
              <div className="n">Ten</div>
              <div className="l">three threat levels, then Survival</div>
            </div>
            <div>
              <div className="k">Towers</div>
              <div className="n">Four</div>
              <div className="l">each with a choice at the last upgrade</div>
            </div>
            <div>
              <div className="k">Cartridge</div>
              <div className="n">4 MB</div>
              <div className="l">with a battery save</div>
            </div>
          </div>

          <nav className="gm-toc" aria-label="On this page">
            {SECTIONS.map(([id, name]) => (
              <a key={id} href={`#${id}`}>
                {name}
              </a>
            ))}
          </nav>

          <Section id="story-h" title="The story">
            <p className="gnote">
              Switch it on and it plays a short manga-style opening, with speed lines, flashes and a growl from the sound
              chip. Any button skips it.
            </p>
            <div className="gm-grid">
              {STORY.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={i} />
              ))}
            </div>
            <h3 className="gm-h3">The crew</h3>
            <div className="gm-grid five">
              {CREW.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={crewAt + i} />
              ))}
            </div>
          </Section>

          <Section id="plays-h" title="How it plays">
            <p className="gnote">
              I liked Acorn Keep, a small tower defense game that is easy to read and easy to start, and wanted one like
              that with aliens in it. You have eight hearts and eight waves a map.
            </p>
            <div className="gm-grid">
              {PLAY.map((w, i) => (
                <article className="gm-way" key={w.file}>
                  <ShotPrint shot={w} at={playAt + i} />
                  <h3>{w.name}</h3>
                  <p>{w.line}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="maps-h" title="The ten maps">
            <p className="gnote">Each battle opens with a picture of the place and a word from one of us. Then the map itself.</p>
            {MAPS.map(([name, line, words], i) => (
              <div className="gm-ending" key={name}>
                <h3>
                  {i + 1}. {name}
                </h3>
                <p className="gnote">{line}</p>
                <div className="gm-grid">
                  <ShotPrint shot={{ file: `scene-${i + 1}.png`, caption: [name, 'Arriving'], alt: `The picture before ${name}. ${words}` }} at={mapsAt + i * 2} />
                  <ShotPrint shot={{ file: `map-${i + 1}.png`, caption: [name, 'Wave 7 of 8'], alt: `${name} in play: bugs streaming along the road past a full set of towers` }} at={mapsAt + i * 2 + 1} />
                </div>
              </div>
            ))}
          </Section>

          <Section id="art-h" title="More art">
            <div className="gm-grid">
              {MOMENTS.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={momentsAt + i} />
              ))}
            </div>
            <h3 className="gm-h3">Towers and bugs</h3>
            <p className="gnote">The small ones are drawn pixel by pixel. A tower is 16 pixels wide.</p>
            <div className="gm-grid">
              {SPRITES.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={spritesAt + i} />
              ))}
            </div>
          </Section>

          <Section id="made-h" title="How we made it">
            <p className="gnote">
              I made it with Claude Code. I said what I wanted, made the pictures, and played the builds. Claude wrote the
              code, the music and the maps, drew the small sprites, cut the trailer, and wrote the tests.
            </p>
            <h3 className="gm-h3">The pictures</h3>
            <p className="gnote">
              The big pictures started in an AI image generator, Gemini, from prompts Claude wrote. First came a sheet of
              the five of us as cartoon characters, and every shot was made from that sheet so we look the same in all of
              them. A converter then brings each one down to 160 pixels wide and works out the colors, line by line.
            </p>
            <div className="gm-grid four">
              {PICTURES.map((s, i) => (
                <ShotPrint key={s.file} shot={s} at={picturesAt + i} />
              ))}
            </div>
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
            <h2 id="note-h">A family game</h2>
            <p>Swarm Breaker is a private build for our own handhelds. There is no ROM or code here.</p>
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
