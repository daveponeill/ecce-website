import type { ReactNode } from 'react'
import type { ThemeKey } from '@/data/themes'

/**
 * Illustrations for the four hero scenes. Each is drawn in a 360 × 360 box
 * (feet on the floor strip at y ≈ 318–326) and shares one small kit:
 * a brain with a node network, a flat figure, a desk and a thought-bubble tail.
 * Faceless on purpose; colours are the site palette.
 */

const PURPLE = '#4E2A84'
const PURPLE_DK = '#5E3A94'
const PURPLE_MID = '#7B4FA6'
const TEAL = '#2E7D6B'
const AMBER = '#C07C1A'
const DEEP = '#2B1654'

const BRAIN_D =
  'M20 44C8 40 6 24 20 20C22 8 38 4 46 12C52 4 70 6 74 18C90 18 96 34 86 44C90 56 78 64 68 60C62 70 46 70 42 62C34 66 22 60 24 52C18 52 18 48 20 44Z'
const GYRI = ['M30 30q8-7 14 0t14 0t12 3', 'M27 44q10-7 18 0t18 1t12-3', 'M40 20q7 8 0 17', 'M58 38q6 9-1 17', 'M36 54q8-5 14 0']
const NODES: [number, number][] = [[30, 33], [46, 27], [63, 31], [76, 41], [38, 48], [56, 46], [50, 58], [70, 52]]
const LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [1, 5], [0, 4], [4, 5], [5, 3], [5, 6], [4, 6], [5, 7], [3, 7]]

const LOGO_PATHS = [
  'M13 18H287M13 172H287M13 326H287',
  'M627 18H400Q353 18 353 65V279Q353 326 400 326H627',
  'M955 18H728Q681 18 681 65V279Q681 326 728 326H955',
  'M1013 18H1287M1013 172H1287M1013 326H1287',
]

function Brain({ cx, cy, w, stroke, node, glow = false }: { cx: number; cy: number; w: number; stroke: string; node: string; glow?: boolean }) {
  const k = w / 100
  return (
    <g transform={`translate(${cx - 50 * k} ${cy - 40 * k}) scale(${k})`}>
      {glow && <ellipse cx="52" cy="40" rx="62" ry="50" fill={node} opacity=".11" />}
      <path d={BRAIN_D} fill="#fff" stroke={stroke} strokeWidth={2.6 / k} strokeLinejoin="round" />
      {GYRI.map((d) => (
        <path key={d} d={d} fill="none" stroke={stroke} strokeWidth={1.5 / k} strokeLinecap="round" opacity=".45" />
      ))}
      {LINKS.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke={node} strokeWidth={1.4 / k} opacity=".85" />
      ))}
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={(3.4 / k) * (i === 5 ? 1.5 : 1)} fill={node} />
      ))}
    </g>
  )
}

/** Two small circles leading from a thought bubble down to a head. */
function Tail({ x1, y1, x2, y2, stroke }: { x1: number; y1: number; x2: number; y2: number; stroke: string }) {
  return (
    <>
      {([[0.35, 6], [0.7, 3.6]] as const).map(([t, r]) => (
        <circle key={t} cx={x1 + (x2 - x1) * t} cy={y1 + (y2 - y1) * t} r={r} fill="#fff" stroke={stroke} strokeWidth={2} />
      ))}
    </>
  )
}

function Person({ x, base, s, body, head, hat, glasses = false }: { x: number; base: number; s: number; body: string; head: string; hat?: string; glasses?: boolean }) {
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M-24 0L-24-36Q-24-56 0-56Q24-56 24-36L24 0Z" fill={body} />
      <circle cx="0" cy="-74" r="17" fill={head} />
      {hat && (
        <>
          <path d="M-19-76A19 19 0 0 1 19-76Z" fill={hat} />
          <rect x="-23" y="-78" width="46" height="5" rx="2.5" fill={hat} />
        </>
      )}
      {glasses && (
        <g fill="none" stroke="#fff" strokeWidth="1.8">
          <circle cx="-7" cy="-74" r="5" />
          <circle cx="7" cy="-74" r="5" />
          <path d="M-2-74h4" />
        </g>
      )}
    </g>
  )
}

function Desk({ cx, top, w, color, front }: { cx: number; top: number; w: number; color: string; front: string }) {
  return (
    <>
      <rect x={cx - w / 2} y={top} width={w} height="9" rx="3" fill={color} />
      <rect x={cx - w / 2 + 6} y={top + 9} width={w - 12} height="26" fill={front} />
    </>
  )
}

function Gear({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={r * 0.5} strokeDasharray={`${r * 0.62} ${r * 0.5}`} />
      <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke={color} strokeWidth={r * 0.2} />
      <circle cx={cx} cy={cy} r={r * 0.26} fill={color} />
    </>
  )
}

/* ── Engineering: a student at a bench, hard hat on, gear in the thought bubble ── */
function Engineering() {
  return (
    <>
      <circle cx="118" cy="88" r="52" fill="#fff" stroke={PURPLE} strokeWidth="2.5" />
      <Gear cx={118} cy={88} r={27} color={PURPLE} />
      <Tail x1={118} y1={140} x2={118} y2={188} stroke={PURPLE} />
      <Person x={118} base={326} s={2.2} body={PURPLE} head={PURPLE_DK} hat={AMBER} />
      <rect x="196" y="262" width="150" height="11" rx="3" fill={PURPLE} />
      <rect x="204" y="273" width="134" height="53" fill="#C9B6E4" />
      <rect x="214" y="214" width="32" height="48" rx="5" fill="#fff" stroke={PURPLE} strokeWidth="2.5" />
      <rect x="217" y="236" width="26" height="23" rx="3" fill={TEAL} opacity=".85" />
      <rect x="262" y="206" width="72" height="56" rx="6" fill={DEEP} />
      <polyline points="268,238 280,238 285,222 292,250 299,230 305,238 328,238" fill="none" stroke="#6FD3B8" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
    </>
  )
}

/* ── Cognition: one learner, a thought bubble of three brain clouds ── */
function Cognition() {
  const cx = 180
  return (
    <>
      <g stroke={TEAL} strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round">
        <line x1={cx - 56} y1="104" x2={cx - 40} y2="80" />
        <line x1={cx + 56} y1="104" x2={cx + 40} y2="80" />
      </g>
      <Brain cx={cx} cy={62} w={112} stroke={TEAL} node={TEAL} glow />
      <Brain cx={cx - 100} cy={116} w={84} stroke={TEAL} node={TEAL} />
      <Brain cx={cx + 100} cy={116} w={84} stroke={TEAL} node={TEAL} />
      <Tail x1={cx} y1={106} x2={cx} y2={130} stroke={TEAL} />
      <Person x={cx} base={304} s={1.9} body="#256A5A" head="#3E9680" />
      <Desk cx={cx} top={292} w={168} color={TEAL} front="#B5D6CB" />
      <rect x={cx - 30} y="258" width="60" height="34" rx="4" fill="#fff" stroke={TEAL} strokeWidth="2.5" />
      <path d={`M${cx - 20} 270h40M${cx - 20} 279h26`} stroke={TEAL} strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
    </>
  )
}

/* ── Culture: a group around one table, one shared mind ── */
const GROUP: [number, string, string][] = [
  [62, PURPLE, PURPLE_DK],
  [140, TEAL, '#3E9680'],
  [220, AMBER, '#A8680F'],
  [298, PURPLE_MID, '#8E64B8'],
]
function Culture() {
  return (
    <>
      <Brain cx={180} cy={84} w={188} stroke={AMBER} node={PURPLE} glow />
      {GROUP.map(([x, body]) => (
        <line key={x} x1="180" y1="118" x2={x} y2="168" stroke={body} strokeWidth="2" strokeDasharray="4 5" />
      ))}
      {GROUP.map(([x, body, head]) => (
        <Person key={x} x={x} base={288} s={1.32} body={body} head={head} />
      ))}
      <rect x="14" y="278" width="332" height="11" rx="3" fill={AMBER} />
      <rect x="30" y="289" width="300" height="30" fill="#EBD6A4" />
      <rect x="128" y="262" width="62" height="16" rx="3" fill="#fff" stroke={AMBER} strokeWidth="2" />
      <rect x="206" y="266" width="22" height="12" rx="2" fill="#F2C75B" />
      <rect x="78" y="268" width="22" height="10" rx="2" fill="#8FD0BC" />
    </>
  )
}

/* ── Education: an instructor at the board ── */
function Education() {
  return (
    <>
      <rect x="118" y="104" width="226" height="156" rx="8" fill={DEEP} stroke={PURPLE_DK} strokeWidth="5" />
      <g stroke="#F5F1E6" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".92">
        <path d="M140 190q14-34 28 0t28 0t28 0t28 0t28 0" />
        <path d="M140 224h60M140 238h96" />
        <g transform="translate(258 128) scale(.05)" strokeWidth="40">
          {LOGO_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
      <path d="M108 244L152 206" stroke={PURPLE_DK} strokeWidth="5" strokeLinecap="round" />
      <Brain cx={62} cy={66} w={124} stroke={PURPLE_MID} node={AMBER} glow />
      <Tail x1={62} y1={118} x2={62} y2={160} stroke={PURPLE_MID} />
      <Person x={62} base={326} s={2.3} body={PURPLE_MID} head={PURPLE_DK} glasses />
    </>
  )
}

export const SCENE_ART: Record<ThemeKey, ReactNode> = {
  identity: <Engineering />,
  wellbeing: <Cognition />,
  mentorship: <Culture />,
  assessment: <Education />,
}

/**
 * Dashed arcs that join the minds across scene boundaries. Drawn in the band's own
 * 1440 × 360 space (four 360-wide zones), so they only show in the single-row layout.
 */
export function SceneArcs() {
  return (
    <svg className="hero-arcs" viewBox="0 0 1440 360" aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="2.2" strokeDasharray="6 7" strokeLinecap="round">
        <path className="flow" d="M1084 70Q1040 40 996 84" stroke={PURPLE_MID} />
        <path className="flow" d="M804 84Q743 62 682 116" stroke={AMBER} />
      </g>
    </svg>
  )
}
