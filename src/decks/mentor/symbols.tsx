import './symbols.css'

// One gold line symbol per slide of "Choose the Right Mentor", matching its phrase (same order as CARDS).
// Drawn in a 100 × 100 box; each one draws itself when the slide arrives, then holds still.

const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

const SIGNPOST = 'M50 92V10 M50 18H80L88 26L80 34H50 M50 44H20L12 52L20 60H50 M38 92H62'
const COMPASS = `${circle(50, 50, 40)} M62 38L56 56L38 62L44 44Z M50 10V17 M50 83V90 M10 50H17 M83 50H90`

const SYMBOLS: string[] = [
  SIGNPOST, // Choose the right mentor
  'M34 34C34 22 42 14 52 14C63 14 70 22 70 31C70 44 52 46 52 60V66 M52 80V82', // Why do mentors matter
  'M28 10H72 M28 90H72 M32 10C32 34 50 40 50 50C50 60 32 66 32 90 M68 10C68 34 50 40 50 50C50 60 68 66 68 90 M40 82H60', // moments in our lives
  COMPASS, // The right guidance can change
  'M30 92L44 10 M70 92L56 10 M50 88V78 M50 66V56 M50 44V36 M50 26V20', // the direction of our journey
  'M10 16H58V48H32L22 58V48H10Z M66 34H90V66H82V78L70 66H46V58', // A moment. A conversation.
  'M10 70H90 M26 70A24 24 0 0 1 74 70 M50 22V34 M22 36L30 44 M78 36L70 44 M10 84H90', // A different future
  'M50 90V46 M50 60C50 40 30 34 16 36C18 52 32 60 50 60 M50 48C50 30 66 20 84 22C82 40 68 48 50 48 M30 90H70', // The first influence
  `${circle(32, 32, 12)} ${circle(68, 32, 12)} M10 84C10 64 20 56 32 56C44 56 54 64 54 84 M46 84C46 64 56 56 68 56C80 56 90 64 90 84`, // The people around us
  'M50 70V30 M50 46C50 30 36 22 22 24C24 38 34 46 50 46 M50 38C50 24 62 14 78 16C76 30 66 38 50 38 M28 70H72L66 92H34Z', // shape who we become
  'M50 6V16 M40 16H60 M36 16H64L70 28V72L64 84H36L30 72V28Z M30 28H70 M30 72H70 M50 40C43 49 43 57 50 62C57 57 57 49 50 40', // Someone who guides you
  `M8 50C22 28 36 20 50 20C64 20 78 28 92 50C78 72 64 80 50 80C36 80 22 72 8 50Z ${circle(50, 50, 14)}`, // A mentor helps you see
  'M12 60L72 28L80 44L20 76Z M72 28L86 22L92 34L80 44 M42 62L34 92 M50 58L62 92', // what you cannot see yet
  'M30 70C22 70 18 60 20 50C22 40 28 36 34 38C40 40 40 52 38 60C37 66 35 70 30 70Z M28 76C32 76 34 80 33 84C32 88 26 88 25 84C24 80 25 76 28 76Z M66 46C58 46 54 36 56 26C58 16 64 12 70 14C76 16 76 28 74 36C73 42 71 46 66 46Z M64 52C68 52 70 56 69 60C68 64 62 64 61 60C60 56 61 52 64 52Z', // Learning through example
  'M50 26C40 18 24 16 10 18V80C24 78 40 80 50 88C60 80 76 78 90 80V18C76 16 60 18 50 26Z M50 26V88', // Missionaries can teach us
  'M50 86C20 64 10 48 10 34C10 22 20 14 30 14C40 14 46 20 50 28C54 20 60 14 70 14C80 14 90 22 90 34C90 48 80 64 50 86Z', // service, faith, and example
  `${circle(50, 50, 7)} ${circle(50, 50, 22)} ${circle(50, 50, 38)}`, // The impact of a mentor
  `${circle(30, 50, 18)} M48 50H90 M78 50V64 M88 50V60`, // The right mentor can help
  'M20 92V10H72V92 M12 92H88 M20 10L46 20V96L20 92 M38 52V60', // open doors to a new future
  SIGNPOST, // Choose the right mentor
  `${circle(42, 42, 28)} M62 62L88 88`, // Look for someone
  'M50 10L61 37L90 39L68 58L75 87L50 71L25 87L32 58L10 39L39 37Z', // whose example inspires you
  'M6 86L36 36L52 60L64 44L94 86Z M64 44V20 M64 20L78 26L64 32', // whose experience teaches you
  'M50 92V56 M50 72L38 62 M50 66L62 58 M50 56C30 56 18 44 22 30C24 18 36 12 46 16C50 8 62 6 70 14C82 14 88 28 82 38C86 50 74 58 50 56Z M34 92H66', // helps you grow
  COMPASS, // The right mentor
  'M50 92V56 M50 56L24 16 M50 56L76 16 M24 16L20 28 M24 16L36 18 M76 16L64 18 M76 16L80 28', // doesn't choose your path
  `M50 90C50 90 22 58 22 38C22 22 34 12 50 12C66 12 78 22 78 38C78 58 50 90 50 90Z ${circle(50, 38, 10)}`, // they help you find it
  'M50 86C20 64 10 48 10 34C10 22 20 14 30 14C40 14 46 20 50 28C54 20 60 14 70 14C80 14 90 22 90 34C90 48 80 64 50 86Z M50 4V0 M84 8L88 4 M16 8L12 4', // Thank You
]

/** The symbol for slide `index`, drawn at (x, y) in a size × size square of the 1600 × 900 slide. */
export function SlideSymbol({ index, x, y, size, delay = 0.15 }: { index: number; x: number; y: number; size: number; delay?: number }) {
  const d = SYMBOLS[index]
  if (!d) return null
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="-4 -4 108 108" className="sym" overflow="visible">
      <path d={d} pathLength={1} style={{ animationDelay: `${delay}s` }} />
    </svg>
  )
}
