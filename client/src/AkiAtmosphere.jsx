import { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import './aki-atmosphere.css'
import { AkiTsukimiMoon } from './AkiLeaf'
import AkiPhotoLeaf, { akiLeafSizeForVariant, akiLeafVariantRoll } from './AkiPhotoLeaf'
import { fujiMomiji, fujiMomijiDay, ginkgoAvenue } from './akiPhotos.js'
import { useAkiPhase } from './useAkiPhase.js'

/** Site-wide fall — keep count low for GPU / mobile. */
const SITE_FALLING_LEAF_COUNT = 8

const FALLING = Array.from({ length: SITE_FALLING_LEAF_COUNT }, (_, i) => {
  const variant = akiLeafVariantRoll(i + 1)
  return {
    id: `leaf-${i}`,
    left: `${(i * 5.5 + 2) % 96}%`,
    delay: `${-(i * 1.05 + (i % 3) * 0.35)}s`,
    dur: `${15 + (i % 7) * 2.6}s`,
    sway: `${3 + (i % 5)}s`,
    variant,
    size: akiLeafSizeForVariant(variant, i + 1),
    leafSeed: i + 1,
    drift: i % 2 === 0 ? 1 : -1,
    rotate: ((i * 37) % 140) - 70,
  }
})

function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export default function AkiAtmosphere({ active }) {
  const phase = useAkiPhase(active)

  useEffect(() => {
    if (!active || typeof document === 'undefined') return undefined
    const onVisible = () => {
      document.documentElement.dataset.akiPhase = phase
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [active, phase])

  const reduced = useMemo(
    () => (typeof window === 'undefined' ? false : prefersReducedMotion()),
    [],
  )

  if (!active || typeof document === 'undefined') return null

  const reducedClass = reduced ? ' is-reduced' : ''
  const phaseClass = phase === 'day' ? ' is-day' : ' is-night'
  const fujiScenery = phase === 'day' ? fujiMomijiDay : fujiMomiji

  return (
    <>
      {createPortal(
        <div className={`aki-atmosphere aki-atmosphere--back${phaseClass}${reducedClass}`} aria-hidden="true">
          <div
            className="aki-atmosphere-scenery aki-atmosphere-scenery--fuji"
            style={{ backgroundImage: `url(${fujiScenery})` }}
          />
          <div
            className="aki-atmosphere-scenery aki-atmosphere-scenery--ginkgo"
            style={{ backgroundImage: `url(${ginkgoAvenue})` }}
          />
          <div className="aki-atmosphere-sky" />
          <div className="aki-atmosphere-dusk" />
          <div className="aki-atmosphere-haze" />
          <div className="aki-atmosphere-horizon" />
          <div className="aki-atmosphere-ground" />
          <div className="aki-atmosphere-vignette" />
        </div>,
        document.body,
      )}

      {phase === 'night'
        ? createPortal(
          <div className={`aki-atmosphere aki-atmosphere--moon${phaseClass}${reducedClass}`} aria-hidden="true">
            <AkiTsukimiMoon className="aki-atmosphere-moon-stack" size={120} />
          </div>,
          document.body,
        )
        : null}

      {createPortal(
        <div className={`aki-atmosphere aki-atmosphere--front${phaseClass}${reducedClass}`} aria-hidden="true">
          {!reduced
            ? FALLING.map((leaf) => (
              <span
                key={leaf.id}
                className={`aki-falling-leaf is-photo is-${leaf.variant}`}
                style={{
                  left: leaf.left,
                  animationDuration: `${leaf.dur}, ${leaf.sway}`,
                  animationDelay: `${leaf.delay}, ${leaf.delay}`,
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
            ))
            : null}
        </div>,
        document.body,
      )}
    </>
  )
}
