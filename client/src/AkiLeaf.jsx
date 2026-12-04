import { useId } from 'react'
import './aki-moon.css'
import {
    GINKGO_OUTLINE,
    GINKGO_STEM,
    GINKGO_VEINS,
    MOMIJI_OUTLINE,
    MOMIJI_STEM,
    MOMIJI_VEINS,
} from './akiLeafShapes.js'

/** Momiji + ichō — Nihonga-inspired watercolor SVG (botanical proportions). */

const PALETTE = {
  crimson: {
    stops: ['#ffb4a8', '#ff6b57', '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d'],
    vein: '#6b1010',
    edge: '#5c0f18',
    highlight: '#fde68a',
  },
  scarlet: {
    stops: ['#fdba74', '#fb923c', '#ea580c', '#c2410c', '#9a3412', '#7c2d12'],
    vein: '#7c2d12',
    edge: '#6b250f',
    highlight: '#fef3c7',
  },
  vermillion: {
    stops: ['#ffa89a', '#e85d4a', '#c0392b', '#a93226', '#922b21', '#641e16'],
    vein: '#5c1810',
    edge: '#4a1410',
    highlight: '#fcd34d',
  },
  gold: {
    stops: ['#fef9c3', '#fde047', '#facc15', '#eab308', '#ca8a04', '#a16207'],
    vein: '#854d0e',
    edge: '#713f12',
    highlight: '#fffbeb',
  },
  amber: {
    stops: ['#fef3c7', '#fcd34d', '#fbbf24', '#f59e0b', '#d97706', '#b45309'],
    vein: '#92400e',
    edge: '#78350f',
    highlight: '#fff7ed',
  },
}

function WatercolorFill({ id, palette }) {
  const s = palette.stops
  return (
    <>
      <linearGradient id={`${id}-wash`} x1="28%" y1="0%" x2="72%" y2="100%">
        <stop offset="0%" stopColor={s[0]} />
        <stop offset="22%" stopColor={s[1]} />
        <stop offset="48%" stopColor={s[2]} />
        <stop offset="72%" stopColor={s[3]} />
        <stop offset="88%" stopColor={s[4]} />
        <stop offset="100%" stopColor={s[5]} />
      </linearGradient>
      <radialGradient id={`${id}-light`} cx="32%" cy="22%" r="58%" fx="28%" fy="18%">
        <stop offset="0%" stopColor={palette.highlight} stopOpacity="0.42" />
        <stop offset="55%" stopColor={palette.highlight} stopOpacity="0.08" />
        <stop offset="100%" stopColor={palette.highlight} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-shade`} cx="68%" cy="78%" r="50%">
        <stop offset="0%" stopColor="#1a0a08" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#1a0a08" stopOpacity="0" />
      </radialGradient>
    </>
  )
}

function MomijiShape({ palette, gid }) {
  return (
    <>
      <WatercolorFill id={gid} palette={palette} />
      <path
        fill={`url(#${gid}-wash)`}
        stroke={palette.edge}
        strokeWidth="0.45"
        strokeLinejoin="round"
        strokeLinecap="round"
        d={MOMIJI_OUTLINE}
      />
      <path fill={`url(#${gid}-light)`} d={MOMIJI_OUTLINE} opacity="0.85" />
      <path fill={`url(#${gid}-shade)`} d={MOMIJI_OUTLINE} opacity="0.7" />
      <path
        fill="none"
        stroke={palette.edge}
        strokeWidth="0.55"
        strokeLinecap="round"
        opacity="0.75"
        d={MOMIJI_STEM}
      />
      {MOMIJI_VEINS.map((d) => (
        <path
          key={d}
          fill="none"
          stroke={palette.vein}
          strokeWidth="0.38"
          strokeLinecap="round"
          opacity="0.5"
          d={d}
        />
      ))}
      <path
        fill="none"
        stroke={palette.vein}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.82"
        d="M50 10 V82"
      />
    </>
  )
}

function GinkgoShape({ palette, gid }) {
  return (
    <>
      <WatercolorFill id={gid} palette={palette} />
      <path
        fill={`url(#${gid}-wash)`}
        stroke={palette.edge}
        strokeWidth="0.42"
        strokeLinejoin="round"
        d={GINKGO_OUTLINE}
      />
      <path fill={`url(#${gid}-light)`} d={GINKGO_OUTLINE} opacity="0.9" />
      <path fill={`url(#${gid}-shade)`} d={GINKGO_OUTLINE} opacity="0.65" />
      <path
        fill="none"
        stroke={palette.edge}
        strokeWidth="0.5"
        strokeLinecap="round"
        opacity="0.8"
        d={GINKGO_STEM}
      />
      {GINKGO_VEINS.map((d) => (
        <path
          key={d}
          fill="none"
          stroke={palette.vein}
          strokeWidth="0.36"
          strokeLinecap="round"
          opacity="0.52"
          d={d}
        />
      ))}
    </>
  )
}

const MOMIJI_TONES = ['crimson', 'vermillion', 'scarlet']
const GINKGO_TONES = ['gold', 'amber']

export default function AkiLeaf({
  variant = 'momiji',
  tone,
  className = '',
  style,
  size = 22,
  rotate = 0,
  toneSeed = 0,
}) {
  const uid = useId().replace(/:/g, '')
  const gid = `aki-leaf-${uid}`
  const toneKey =
    tone ||
    (variant === 'ginkgo'
      ? GINKGO_TONES[Math.abs(toneSeed) % GINKGO_TONES.length]
      : MOMIJI_TONES[Math.abs(toneSeed) % MOMIJI_TONES.length])
  const palette = PALETTE[toneKey] || PALETTE.crimson
  const isGinkgo = variant === 'ginkgo'
  const width = isGinkgo ? Math.round(size * 1.34) : Math.round(size * 0.92)
  const height = isGinkgo ? Math.round(size * 0.74) : Math.round(size * 1.04)
  const viewBox = isGinkgo ? '0 0 100 82' : '0 0 100 100'
  return (
    <svg
      className={`aki-leaf-svg is-${variant} ${className}`.trim()}
      viewBox={viewBox}
      shapeRendering="geometricPrecision"
      width={width}
      height={height}
      style={{
        ...style,
        transform: rotate ? `rotate(${rotate}deg)` : style?.transform,
      }}
      aria-hidden="true"
    >
      {isGinkgo ? (
        <GinkgoShape palette={palette} gid={gid} />
      ) : (
        <MomijiShape palette={palette} gid={gid} />
      )}
    </svg>
  )
}

/** Luminous tsukimi moon (CSS halos — soft 月見, not cartoon SVG). */
export function AkiTsukimiMoon({ className = '', size = 96 }) {
  return (
    <div
      className={`aki-tsukimi-moon-stack ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="aki-moon-corona" />
      <span className="aki-moon-aura is-outer" />
      <span className="aki-moon-aura is-mid" />
      <span className="aki-moon-aura is-inner" />
      <span className="aki-moon-disc" />
      <span className="aki-moon-shimmer" />
    </div>
  )
}
