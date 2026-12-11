import { Nav } from './components/Nav';
import Footer from './components/Footer';
import TetrisPrint from './components/home/TetrisPrint';
import ThenNowStill from './components/home/ThenNowStill';
import Highlights from './components/home/Highlights';
import GitHubMap from './components/home/GitHubMap';
import ProjectFilter from './components/home/ProjectFilter';
import { homeProjects, buildCounts, HIGHLIGHTS } from '@/lib/projects';
import contributions from '@/data/github-contributions.json';

/*
 * The homepage, in the design system (app/design-system.css, shown on /design). Deliberately not a résumé:
 * name, Tetris and the headshot, then the building. Project copy lives in lib/projects.ts.
 */

// Wes's own words for the space under his name (4 Oct 2026): casual, first person, not a tagline.
// "what I've made at work" links to the pals' write-up (/work), so the day-job tools are one click from the top.
const INTRO = [
  "Hey, I'm Wes. I run security compliance and audits, and before that I spent 10 years as a software engineer. These days I build the tools that do the checking: AI agents that test controls and collect audit evidence, so the work runs all the time and not once a year. Here's some of ",
  "what I've made at work",
  ", and what I'm tinkering with at home.",
];

export default function HomePage() {
  return (
    <>
      {/* The header stays on screen here (only here): the projects' slim bar shows just under it. */}
      <Nav theme sticky />
      <main className="wb wb-page">
        <div className="wrap">
          <section className="hero" aria-label="Wesley Bard">
            <div className="hero-text">
              <div className="eyebrow">Governance, Risk &amp; Compliance · Newfold Digital</div>
              <h1 className="name">Wesley Bard</h1>
              <p className="lede">
                {INTRO[0]}
                <a href="/work">{INTRO[1]}</a>
                {INTRO[2]}
              </p>
            </div>
            <TetrisPrint />
          </section>

          <ThenNowStill counts={buildCounts()} />

          <Highlights />

          {/* "Explore projects", its chips, the note and one grid of every project, newest first (Wes, 24 Nov 2026). */}
          <ProjectFilter projects={homeProjects()} highlights={HIGHLIGHTS}>
            <GitHubMap data={contributions} />
          </ProjectFilter>
        </div>
      </main>
      <Footer />
    </>
  );
}
