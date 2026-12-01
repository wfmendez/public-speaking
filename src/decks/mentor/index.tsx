import '@fontsource/inter-tight/600.css'
import '@fontsource/inter-tight/800.css'
import './mentor.css'
import type { SlideDef } from '../../deck'
import { SlideSymbol } from './symbols'

// "Choose the Right Mentor", from Choose_the_Right_Mentor_FINAL.pptx, in the Editorial navy style:
// the original navy and gold, bold clean type, six words or fewer per slide.
// The original's text is kept word for word, only split across slides.
// Each chapter's photo lives in MentorBackdrop, so it stays put while the words change.

type Kind = 'title' | 'line' | 'gold' | 'chapter'
export type Card = { text: string[]; kind?: Kind; num?: string; photo?: number }

export const CARDS: Card[] = [
  { kind: 'title', text: ['Choose the', 'right mentor'] },
  { text: ['Why do mentors matter'] },
  { text: ['at certain moments', 'in our lives?'] },
  { text: ['The right guidance', 'can change'] },
  { text: ['the direction', 'of our journey.'] },
  { kind: 'gold', text: ['A moment.', 'A conversation.'] },
  { kind: 'gold', text: ['A different future.'] },

  { kind: 'chapter', num: '01', photo: 1, text: ['The first', 'influence'] },
  { num: '01', photo: 1, text: ['The people', 'around us'] },
  { num: '01', photo: 1, text: ['shape who', 'we become.'] },

  { kind: 'chapter', num: '02', photo: 2, text: ['Someone who', 'guides you'] },
  { num: '02', photo: 2, text: ['A mentor helps', 'you see'] },
  { num: '02', photo: 2, text: ['what you cannot', 'see yet.'] },

  { kind: 'chapter', num: '03', photo: 3, text: ['Learning', 'through example'] },
  { num: '03', photo: 3, text: ['Missionaries', 'can teach us'] },
  { num: '03', photo: 3, text: ['through service,', 'faith, and example.'] },

  { kind: 'chapter', num: '04', photo: 4, text: ['The impact', 'of a mentor'] },
  { num: '04', photo: 4, text: ['The right mentor', 'can help'] },
  { num: '04', photo: 4, text: ['open doors', 'to a new future.'] },

  { kind: 'title', text: ['Choose the', 'right mentor'] },
  { text: ['Look for someone'] },
  { text: ['whose example', 'inspires you,'] },
  { text: ['whose experience', 'teaches you,'] },
  { text: ['and whose guidance', 'helps you grow.'] },
  { kind: 'gold', text: ['The right mentor'] },
  { kind: 'gold', text: ['doesn’t choose', 'your path —'] },
  { kind: 'gold', text: ['they help you', 'find it.'] },

  { kind: 'title', text: ['Thank You'] },
]

function Words({ card }: { card: Card }) {
  const kind = card.kind ?? 'line'
  const cls = ['mt-words', kind, card.photo ? 'beside' : 'wide'].join(' ')
  return (
    <foreignObject x={0} y={0} width={1600} height={900}>
      <div className={cls}>
        {card.num && <p className="mt-num">{card.num}</p>}
        {(kind === 'title' || kind === 'chapter') && <span className="mt-rule" />}
        <p className="mt-big">{card.text.join(' ')}</p>
      </div>
    </foreignObject>
  )
}

export const slides: SlideDef[] = CARDS.map((card, i) => ({
  steps: 0,
  Slide: () => <><SlideSymbol index={i} x={120} y={card.photo ? 120 : 100} size={card.photo ? 170 : 210} /><Words card={card} /></>,
}))

/** Photo areas: tall photos fill the right side; the wide group photo is shown whole. */
export const PHOTOS: Record<number, { x: number; w: number; fit: string }> = {
  1: { x: 740, w: 860, fit: 'xMidYMid slice' },
  2: { x: 740, w: 860, fit: 'xMidYMid slice' },
  3: { x: 600, w: 1000, fit: 'xMaxYMid meet' },
  4: { x: 740, w: 860, fit: 'xMidYMid slice' },
}

/** Stays mounted across slides: a chapter's photo fades in once, holds while its words change, then fades out. */
export function MentorBackdrop({ slide }: { slide: number }) {
  const active = CARDS[slide]?.photo
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" className="mt-backdrop">
      <defs>
        <linearGradient id="mt-shade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.46" stopColor="#121F30" stopOpacity="1" />
          <stop offset="0.62" stopColor="#121F30" stopOpacity="0.55" />
          <stop offset="0.8" stopColor="#121F30" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Object.entries(PHOTOS).map(([n, p]) => (
        <g key={n} className={`mt-photo${Number(n) === active ? ' on' : ''}`}>
          <image href={`/mentor/image${n}.jpg`} x={p.x} y={0} width={p.w} height={900} preserveAspectRatio={p.fit} />
          <rect width={1600} height={900} fill="url(#mt-shade)" />
        </g>
      ))}
    </svg>
  )
}
