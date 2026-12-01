import '@fontsource/caveat/600.css'
import '@fontsource/inter-tight/800.css'
import './camino.css'
import { Fragment, type CSSProperties } from 'react'
import type { SlideDef } from '../../deck'
import { CARDS, type Card } from './index'
import { SlideSymbol } from './symbols'

// "Choose the Right Mentor", Camino style: the same 27 slides as /mentor, on cream paper.
// On every slide a gold path draws itself and a dot walks it (the journey), and the words rise one by one.
// Each chapter's photo opens once in an arch where the path arrives, and stays while its words change.
// Everything settles about two seconds after the click.

// Paths for slides without a photo, kept in the lower part of the slide, below the words.
const WIDE_PATHS = [
  'M-20,800 C260,740 330,600 560,630 S900,800 1080,660 S1360,540 1480,560',
  'M-20,660 C240,780 520,820 760,730 S1100,580 1300,680 S1440,780 1490,730',
  'M-20,830 C300,780 480,680 720,720 S1060,830 1260,730 S1420,620 1480,640',
]
// On photo slides the path ends at the foot of the arch.
const PHOTO_PATH = 'M-20,830 C280,830 520,780 720,760 S930,760 1000,770'

function Rise({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="cm-w"><span style={{ animationDelay: `${delay + i * 0.09}s` }}>{w}</span></span>
        </Fragment>
      ))}
    </>
  )
}

function CaminoSlide({ card, index }: { card: Card; index: number }) {
  const kind = card.kind ?? 'line'
  const d = card.photo ? PHOTO_PATH : WIDE_PATHS[index % WIDE_PATHS.length]
  return (
    <>
      <path d={d} pathLength={1} className="cm-path" />
      <SlideSymbol index={index} x={120} y={26} size={150} />
      <foreignObject x={0} y={0} width={1600} height={900}>
        <div className="cm-layer">
          <div className="cm-dot" style={{ offsetPath: `path('${d}')` } as CSSProperties} />
          <div className={`cm-words ${kind} ${card.photo ? 'beside' : 'wide'}`}>
            {card.num && <p className="cm-num">{card.num}</p>}
            <p className="cm-big"><Rise text={card.text.join(' ')} delay={card.num ? 0.55 : 0.4} /></p>
          </div>
        </div>
      </foreignObject>
    </>
  )
}

export const slides: SlideDef[] = CARDS.map((card, i) => ({ steps: 0, Slide: () => <CaminoSlide card={card} index={i} /> }))

/** Stays mounted across slides: a chapter's photo opens in its arch once, holds for the chapter, then closes. */
export function CaminoBackdrop({ slide }: { slide: number }) {
  const active = CARDS[slide]?.photo
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" className="cm-backdrop">
      <foreignObject x={0} y={0} width={1600} height={900}>
        <div className="cm-layer">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`cm-arch p${n}${n === active ? ' on' : ''}`}>
              <img src={`/mentor/image${n}.jpg`} />
            </div>
          ))}
        </div>
      </foreignObject>
    </svg>
  )
}
