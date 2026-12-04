import { useEffect, useState } from 'react'
import AkiPhotoLeaf, { akiLeafSizeForVariant, akiLeafVariantRoll } from './AkiPhotoLeaf'

function makeFallingLeaf(seq) {
  const variant = akiLeafVariantRoll(seq)
  return {
    id: `chat-leaf-${seq}-${Math.random().toString(36).slice(2, 7)}`,
    left: 4 + Math.random() * 90,
    size: akiLeafSizeForVariant(variant, seq),
    leafSeed: seq,
    duration: 9 + Math.random() * 8,
    delay: Math.random() * 0.4,
    drift: Math.random() > 0.5 ? 1 : -1,
    variant,
    rotate: Math.round((Math.random() - 0.5) * 140),
  }
}

const CHAT_MAX_LEAVES = 5
const CHAT_SPAWN_MS = 1800

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

/** Falling momiji + ichō SVG leaves (sparse — chat stays light). */
export default function ChatAkiFall() {
  const [leaves, setLeaves] = useState([])

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    let seq = 0
    let cancelled = false
    const timeoutIds = []

    const spawn = () => {
      if (cancelled) return
      seq += 1
      const next = makeFallingLeaf(seq)
      setLeaves((prev) => [...prev, next].slice(-CHAT_MAX_LEAVES))
      timeoutIds.push(
        window.setTimeout(() => {
          setLeaves((prev) => prev.filter((item) => item.id !== next.id))
        }, (next.duration + 1) * 1000),
      )
    }

    spawn()
    const timer = window.setInterval(spawn, CHAT_SPAWN_MS)
    return () => {
      cancelled = true
      window.clearInterval(timer)
      timeoutIds.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  return (
    <div className="hana-chat-aki-fall" aria-hidden="true">
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          className={`hana-chat-aki-fall-item is-photo is-${leaf.variant}`}
          style={{
            left: `${leaf.left}%`,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
            '--aki-drift': leaf.drift,
          }}
        >
          <AkiPhotoLeaf
            variant={leaf.variant}
            size={leaf.size}
            rotate={leaf.rotate}
            leafSeed={leaf.leafSeed}
          />
        </span>
      ))}
    </div>
  )
}
