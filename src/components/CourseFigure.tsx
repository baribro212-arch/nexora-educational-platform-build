import type { ReactNode } from 'react'
import type { Course } from '../data/types'

/*
 * Every course is pictured by something from its own subject, drawn with the same
 * two inks. The pictures are decorative: the course title always stands beside them.
 */

const tones = {
  stone: { bg: '#E9E6DC', fg: '#171717', ac: '#244C3B' },
  green: { bg: '#244C3B', fg: '#F7F6F2', ac: '#A9C4B3' },
  ink: { bg: '#171717', fg: '#F7F6F2', ac: '#A9C4B3' },
  sage: { bg: '#CDD9CF', fg: '#171717', ac: '#244C3B' },
}
type Tone = (typeof tones)[keyof typeof tones]

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** Turns a function into an SVG path. */
const plot = (x0: number, x1: number, f: (x: number) => number, step = 4) =>
  range(Math.round((x1 - x0) / step) + 1)
    .map((i) => `${i ? 'L' : 'M'}${x0 + i * step} ${f(x0 + i * step).toFixed(1)}`)
    .join('')

const bell = (x: number) => 210 - 150 * Math.exp(-(((x - 200) / 62) ** 2) / 2)

const figures: Record<string, [keyof typeof tones, (t: Tone) => ReactNode]> = {
  'python-everyday': ['green', ({ fg, ac }) => (
    // A loop: indented lines that belong together.
    <g strokeWidth="10" strokeLinecap="round" stroke={fg}>
      <path d="M70 70h34M122 70h54M194 70h24M236 70h86" />
      <path d="M110 112h46M174 112h92" stroke={ac} />
      <path d="M150 154h70M238 154h40" stroke={ac} />
      <path d="M70 196h60M148 196h100" />
      <path d="M78 94v78" strokeWidth="2" opacity=".5" />
    </g>
  )],
  'how-the-web-works': ['stone', ({ fg, ac, bg }) => (
    <g fill="none" stroke={fg} strokeWidth="3">
      <rect x="52" y="82" width="96" height="70" /><path d="M36 168h128" strokeWidth="6" />
      <rect x="276" y="62" width="74" height="112" fill={ac} stroke="none" />
      <path d="M288 84h50M288 106h50M288 128h50" stroke={bg} />
      <path d="M164 100h92m-12-9 13 9-13 9M260 136h-92m12-9-13 9 13 9" stroke={ac} />
    </g>
  )],
  'sql-data': ['ink', ({ fg, ac }) => (
    <g>
      {range(6).map((r) => range(4).map((c) => (
        <rect key={`${r}${c}`} x={62 + c * 72} y={50 + r * 28} width={c === 3 ? 60 : 66} height="20"
          fill={r === 2 || r === 4 ? ac : fg} opacity={r === 0 ? 1 : r === 2 || r === 4 ? 1 : 0.18} />
      )))}
    </g>
  )],
  'financial-statements': ['stone', ({ fg, ac }) => (
    // Assets on the left equal liabilities plus equity on the right.
    <g fontFamily="inherit" fontSize="15" fontWeight="600">
      <rect x="92" y="44" width="100" height="172" fill={fg} />
      <rect x="208" y="44" width="100" height="95" fill={ac} />
      <rect x="208" y="143" width="100" height="73" fill={ac} opacity=".45" />
      <path d="M72 217.500h256" stroke={fg} strokeWidth="3" />
    </g>
  )],
  'pricing-product': ['sage', ({ fg, ac }) => (
    <g fill="none" stroke={fg} strokeWidth="3">
      <path d="M90 130h104v84H90z" fill={ac} stroke="none" />
      <path d="M90 44v170h236" />
      <path d="M90 62 306 200" strokeWidth="4" />
      <circle cx="195" cy="130" r="8" fill={fg} stroke="none" />
    </g>
  )],
  'writing-at-work': ['green', ({ fg, ac }) => (
    // A paragraph with most of it crossed out.
    <g strokeLinecap="round">
      <g stroke={fg} strokeWidth="9" opacity=".3">
        <path d="M76 62h248M76 92h210M76 152h236M76 182h248M76 212h150" />
      </g>
      <path d="M76 122h196" stroke={fg} strokeWidth="9" />
      <g stroke={ac} strokeWidth="2.500"><path d="M64 64 336 60M64 94l236-5M64 150l262 4M64 184l272-5M64 211l176 3" /></g>
    </g>
  )],
  'typography-fundamentals': ['stone', ({ fg, ac }) => (
    <g>
      <text x="200" y="176" textAnchor="middle" fontSize="176" fontWeight="600" letterSpacing="-8" fill={fg}>Rag</text>
      <g stroke={ac} strokeWidth="1.500"><path d="M24 176h352M24 80.500h352M24 49.500h352M24 214h352" /></g>
    </g>
  )],
  'interface-design': ['ink', ({ fg, ac }) => (
    <g>
      <rect x="140" y="30" width="120" height="200" fill={fg} />
      <path d="M154 54h56" stroke="#171717" strokeWidth="8" />
      <path d="M154 76h92M154 88h70" stroke="#171717" strokeWidth="3" opacity=".5" />
      <path d="M154 108h92v24h-92zM154 142h92v24h-92z" fill="none" stroke="#171717" strokeWidth="1.500" />
      <rect x="154" y="184" width="92" height="28" fill="#244C3B" />
      <g stroke={ac} strokeWidth="1.500"><path d="M126 166v18M121 166h10M121 184h10M274 184v28M269 184h10M269 212h10M140 16h120M140 11v10M260 11v10" /></g>
    </g>
  )],
  'color-that-works': ['sage', () => (
    // The same gray, twice. It looks lighter on the dark square.
    <g>
      <path d="M0 0h200v260H0z" fill="#171717" /><path d="M200 0h200v260H200z" fill="#E9E6DC" />
      <path d="M60 90h80v80H60zM260 90h80v80h-80z" fill="#8B8B88" />
    </g>
  )],
  'spanish-first': ['green', ({ fg }) => (
    <text x="200" y="152" textAnchor="middle" fontSize="70" fontWeight="600" letterSpacing="-3" fill={fg}>¿Qué tal?</text>
  )],
  'french-pronunciation': ['stone', ({ fg, ac, bg }) => (
    // The vowel chart: tongue position from front to back, and from high to low.
    <g fontSize="25" fontWeight="600" fill={fg}>
      <path d="M78 54h250v154H200z" fill="none" stroke={ac} strokeWidth="2" /><path d="M119 105h209M159 156h169" stroke={ac} strokeWidth="2" />
      {([['i', 78, 54], ['y', 140, 54], ['u', 328, 54], ['e', 119, 105], ['ø', 184, 105], ['o', 328, 105], ['ɛ', 159, 156], ['ɔ', 328, 156], ['a', 200, 208]] as const).map(([v, x, y]) => (
        <g key={v}><circle cx={x} cy={y} r="19" fill={v === 'y' ? ac : bg} /><text x={x} y={y + 8} textAnchor="middle" fill={v === 'y' ? '#F7F6F2' : fg}>{v}</text></g>
      ))}
    </g>
  )],
  'academic-english': ['ink', ({ fg, ac }) => (
    // One claim, held up by its evidence.
    <g>
      <path d="M200 74v46M94 176v-56h212v56M200 120v56" fill="none" stroke={ac} strokeWidth="2.500" />
      <path d="M118 42h164v36H118z" fill={fg} />
      <path d="M50 176h88v36H50zM156 176h88v36h-88zM262 176h88v36h-88z" fill={ac} />
    </g>
  )],
  'statistics-clear': ['sage', ({ fg, ac }) => (
    <g>
      {range(17).map((i) => { const x = 64 + i * 17; const y = bell(x + 7); return <rect key={i} x={x} y={y} width="14" height={212 - y} fill={ac} opacity={Math.abs(x + 7 - 200) < 62 ? 1 : 0.4} /> })}
      <path d={plot(48, 352, bell)} fill="none" stroke={fg} strokeWidth="3" />
      <path d="M40 213.500h320" stroke={fg} strokeWidth="3" />
    </g>
  )],
  'calculus-change': ['green', ({ fg, ac }) => {
    const f = (x: number) => 214 - 0.0019 * (x - 60) ** 2
    const at = 244
    const slope = -0.0038 * (at - 60)
    return (
      <g fill="none">
        <path d="M60 36v178h290" stroke={fg} strokeWidth="2" opacity=".5" />
        <path d={plot(60, 356, f)} stroke={fg} strokeWidth="4" />
        <path d={`M${at - 110} ${f(at) - slope * 110}L${at + 110} ${f(at) + slope * 110}`} stroke={ac} strokeWidth="3" />
        <circle cx={at} cy={f(at)} r="8" fill={ac} />
      </g>
    )
  }],
  'linear-algebra': ['ink', ({ fg, ac }) => (
    // The grid after a shear, with the two arrows that define it.
    <g fill="none">
      <g stroke={fg} strokeWidth="1.500" opacity=".35">
        {range(13).map((i) => <path key={i} d={`M${-60 + i * 44} 260 ${44 + i * 44} 0`} />)}
        {range(6).map((i) => <path key={i} d={`M0 ${26 + i * 42}h400`} />)}
      </g>
      <path d="M160 194h80M160 194l33-82" stroke={ac} strokeWidth="5" />
      <path d="m240 185 18 9-18 9zM184 110l16-15 1 22z" fill={ac} />
      <circle cx="160" cy="194" r="6" fill={fg} />
    </g>
  )],
  'how-cells-work': ['sage', ({ fg, ac, bg }) => (
    <g>
      <path d="M196 30c62-6 128 30 134 92 6 64-56 112-124 110S74 194 72 132c-1-58 62-96 124-102Z" fill={bg} stroke={ac} strokeWidth="9" />
      <circle cx="178" cy="120" r="44" fill={ac} /><circle cx="190" cy="112" r="14" fill={bg} />
      {([[264, 90, 30], [258, 176, -20], [126, 190, 24]] as const).map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke={fg} strokeWidth="3"><ellipse rx="27" ry="14" /><path d="M-18 4v-8l8 10v-14l9 16v-17l9 15v-12l8 7" strokeWidth="2" /></g>
      ))}
      <g fill={fg}>{([[238, 130], [290, 134], [200, 196], [110, 92], [230, 60], [108, 142], [302, 166], [182, 62]] as const).map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.500" />)}</g>
    </g>
  )],
  'night-sky': ['ink', ({ fg, ac }) => {
    // The Big Dipper, with its pointer stars extended to Polaris.
    const dipper = [[62, 120], [108, 128], [142, 148], [184, 160], [196, 204], [262, 208], [270, 164]] as const
    return (
      <g>
        <path d={`M${dipper.map((p) => p.join(' ')).join('L')}L184 160`} fill="none" stroke={fg} strokeWidth="1.500" opacity=".45" />
        <path d="M270 164 304 34" stroke={ac} strokeWidth="1.500" strokeDasharray="2 6" />
        {dipper.map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill={fg} />)}
        <circle cx="304" cy="34" r="7" fill={ac} />
        <g fill={fg} opacity=".5">{([[40, 50], [96, 30], [150, 74], [222, 48], [342, 96], [366, 196], [330, 232], [110, 220], [36, 190], [226, 108]] as const).map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.800" />)}</g>
      </g>
    )
  }],
  'climate-systems': ['stone', ({ fg, ac }) => (
    // Sunlight arrives; some heat leaves, some is returned.
    <g fill="none" strokeWidth="5" stroke={fg}>
      <path d="M0 260V222q200-52 400 0v38Z" fill={ac} stroke="none" />
      <path d="M0 126q200-52 400 0" stroke={ac} strokeWidth="2" /><path d="M0 110q200-52 400 0" stroke={ac} strokeWidth="2" opacity=".5" />
      <path d="m64 20 62 156m3-22-3 23-18-13" />
      <path d="M208 180V34m-12 15 12-16 12 16" stroke={ac} />
      <path d="M262 182v-62q0-22 22-22t22 22v56m-12-15 12 16 12-16" stroke={ac} />
    </g>
  )],
}

export function CourseFigure({ course, className = '' }: { course: Course; className?: string }) {
  const [tone, draw] = figures[course.id]
  const t = tones[tone]
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`block aspect-[20/13] w-full rounded-sm ${className}`} style={{ background: t.bg }}>
      {draw(t)}
    </svg>
  )
}
