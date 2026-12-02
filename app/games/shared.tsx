import type { ReactNode } from 'react';
import Print from '../components/home/Print';
import { placement } from '@/lib/projects';

/*
 * The pieces every game page builds with: a screenshot as a taped print, and a headed section. A page passes its own
 * picture folder, so nothing here names a game.
 */

export interface Shot {
  file: string;
  caption: [string, string];
  alt: string;
}

/**
 * A screenshot's size on the site: the console's screen at 4x, so every site pixel is a whole game pixel. The Game Boy
 * Color's 160x144 (10:9) with `gbc`, else the Game Boy Advance's 240x160 (3:2).
 */
export function shotSize(gbc = false): { width: number; height: number } {
  return gbc ? { width: 640, height: 576 } : { width: 960, height: 640 };
}

// A screenshot as a taped print, not a link. The width and height keep its room while it loads; games.css
// sets the height back to auto so the attribute never stretches it.
export function ShotPrint({ shot, at, dir, gbc = false }: { shot: Shot; at: number; dir: string; gbc?: boolean }) {
  const { tilt, tapes } = placement(at);
  const { width, height } = shotSize(gbc);
  return (
    <Print
      tilt={tilt}
      tapes={tapes}
      caption={
        <>
          <span>{shot.caption[0]}</span>
          <span>{shot.caption[1]}</span>
        </>
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are served as they are */}
      <img className={gbc ? 'ph shot gbc' : 'ph shot'} src={`${dir}/${shot.file}`} alt={shot.alt} width={width} height={height} loading="lazy" />
    </Print>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="sec" aria-labelledby={id}>
      <div className="sec-h">
        <h2 id={id}>{title}</h2>
      </div>
      {children}
    </section>
  );
}
