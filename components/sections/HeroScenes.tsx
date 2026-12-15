'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { THEME_ORDER, THEMES, type ThemeKey } from '@/data/themes'
import { SCENE_ART, SceneArcs } from '@/components/sections/HeroArt'

/**
 * The hero band: four scenes, one per research theme, in the order of the logo's
 * E · C · C · E. Each scene has an icon bubble that opens a panel.
 *
 * Wide screens: one row edge to edge; the panel covers 90% of the scene it belongs to.
 * Narrower screens: a 2×2 grid; the panel grows out of that scene's outer corner and covers 90% of the grid.
 *
 * The panel is a NON-MODAL <dialog> opened with show() (not the top layer): it must
 * scroll with the page and sit exactly over the band. Native <dialog> doesn't close
 * on Esc or outside-click when non-modal, so those are handled here.
 */

const E_BARS = 'M13 18H287M13 172H287M13 326H287'
const C_BRACKET = 'M287 18H60Q13 18 13 65V279Q13 326 60 326H287'
const GLYPH_PATH: Record<ThemeKey, string> = {
  identity: E_BARS,
  wellbeing: C_BRACKET,
  mentorship: C_BRACKET,
  assessment: E_BARS,
}

// Icons match the Research cards (no rounded-rect background).
const ICONS: Record<ThemeKey, ReactNode> = {
  identity: (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="19" r="8" fill="#7B4FA6" />
      <path d="M10 43 Q10 31 24 31 Q38 31 38 43" fill="#7B4FA6" />
      <polygon points="24,3 25.8,9 32,9 27,12.8 29,19 24,15.2 19,19 21,12.8 16,9 22.2,9" fill="#C07C1A" />
    </svg>
  ),
  wellbeing: (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M16 22 Q16 15 22 17 Q24 18 24 20 Q24 18 26 17 Q32 15 32 22 Q32 29 24 35 Q16 29 16 22Z" fill="#2E7D6B" />
      <polyline points="10,40 17,34 25,37 38,26" fill="none" stroke="#4E2A84" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="38" cy="26" r="3" fill="#4E2A84" />
    </svg>
  ),
  mentorship: (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="16" cy="19" r="6" fill="#4E2A84" />
      <path d="M8 39 Q8 30 16 30 Q24 30 24 39" fill="#4E2A84" />
      <circle cx="32" cy="19" r="6" fill="#2E7D6B" />
      <path d="M24 39 Q24 30 32 30 Q40 30 40 39" fill="#2E7D6B" />
      <path d="M19 14 Q24 7 29 14" fill="none" stroke="#C07C1A" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="8" r="3.5" fill="#C07C1A" />
    </svg>
  ),
  assessment: (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect x="12" y="7" width="24" height="34" rx="5" fill="#fff" stroke="#8F84B0" strokeWidth="2" />
      <rect x="16" y="13" width="16" height="3" rx="1.5" fill="#B9B2C8" />
      <rect x="16" y="19" width="16" height="3" rx="1.5" fill="#B9B2C8" />
      <rect x="16" y="25" width="10" height="3" rx="1.5" fill="#B9B2C8" />
      <polyline points="16,34 20,38 28,30" fill="none" stroke="#2E7D6B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

type Pending = { kind: 'bubble'; key: ThemeKey } | { kind: 'dot'; id: string } | null

export default function HeroScenes() {
  const [open, setOpen] = useState<ThemeKey | null>(null)
  const dialogs = useRef<Partial<Record<ThemeKey, HTMLDialogElement | null>>>({})
  const bubbles = useRef<Partial<Record<ThemeKey, HTMLButtonElement | null>>>({})
  const dots = useRef<Record<string, HTMLButtonElement | null>>({})
  const pending = useRef<Pending>(null)

  // Sync React state -> native dialog state, then place focus deliberately.
  useEffect(() => {
    for (const k of THEME_ORDER) {
      const d = dialogs.current[k]
      if (!d) continue
      if (k === open && !d.open) d.show() // non-modal; focuses the first control (Close)
      else if (k !== open && d.open) d.close()
    }
    const p = pending.current
    pending.current = null
    if (p?.kind === 'bubble') bubbles.current[p.key]?.focus()
    if (p?.kind === 'dot') dots.current[p.id]?.focus()
  }, [open])

  const close = useCallback(
    (restoreFocus: boolean) => {
      if (restoreFocus && open) pending.current = { kind: 'bubble', key: open }
      setOpen(null)
    },
    [open],
  )

  const go = useCallback((to: ThemeKey) => {
    pending.current = { kind: 'dot', id: `${to}:${to}` } // keep focus on the matching dot
    setOpen(to)
  }, [])

  // Esc and click-outside (a non-modal dialog gets neither natively).
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(true)
    }
    const onDown = (e: PointerEvent) => {
      const d = dialogs.current[open]
      if (d && !d.contains(e.target as Node)) close(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open, close])

  // Left/Right on a dot moves between themes.
  const onPanelKey = (e: React.KeyboardEvent, from: ThemeKey) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    if (!(e.target as HTMLElement).hasAttribute('data-dot')) return
    e.preventDefault()
    const i = THEME_ORDER.indexOf(from)
    const step = e.key === 'ArrowRight' ? 1 : THEME_ORDER.length - 1
    go(THEME_ORDER[(i + step) % THEME_ORDER.length])
  }

  return (
    <div className="hero-scenes" data-open={open ?? undefined}>
      {THEME_ORDER.map((k, i) => {
        const t = THEMES[k]
        return (
          <div
            key={k}
            className={`hero-scene hero-scene--${t.tile}`}
            data-active={open === k ? '' : undefined}
            style={{ '--i': i } as CSSProperties}
          >
            <svg className="hero-scene-art" viewBox="0 0 360 360" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
              {SCENE_ART[k]}
            </svg>
            <div className="hero-scene-cap">
              <svg viewBox="0 0 300 340" aria-hidden="true" focusable="false">
                <path d={GLYPH_PATH[k]} />
              </svg>
              <b>{t.word}</b>
              <span>{t.caption}</span>
            </div>
            <button
              type="button"
              className="hero-bubble"
              ref={(el) => {
                bubbles.current[k] = el
              }}
              aria-label={`${t.title}: learn more`}
              aria-haspopup="dialog"
              aria-expanded={open === k}
              aria-controls={`hero-panel-${k}`}
              onClick={() => setOpen(k)}
            >
              {ICONS[k]}
            </button>
          </div>
        )
      })}

      <SceneArcs />

      {THEME_ORDER.map((k, i) => {
        const t = THEMES[k]
        return (
          <dialog
            key={k}
            style={{ '--i': i } as CSSProperties}
            id={`hero-panel-${k}`}
            className={`hero-panel hero-panel--${t.tile}`}
            aria-labelledby={`hero-panel-${k}-title`}
            ref={(el) => {
              dialogs.current[k] = el
            }}
            onKeyDown={(e) => onPanelKey(e, k)}
          >
            <div className="hero-panel-top">
              <span className="hero-panel-icon" aria-hidden="true">{ICONS[k]}</span>
              <button type="button" className="hero-panel-close" aria-label="Close" onClick={() => close(true)}>
                <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path d="M5 5L15 15M15 5L5 15" />
                </svg>
              </button>
            </div>
            <p className="hero-panel-word">{t.word}</p>
            <h2 id={`hero-panel-${k}-title`}>{t.title}</h2>
            <p className="hero-panel-desc">
              {t.short}
            </p>
            <div className="hero-panel-foot">
              <Link href={t.href} className="hero-panel-cta">Explore →</Link>
              <div className="hero-panel-dots" role="group" aria-label="Choose a theme">
                {THEME_ORDER.map((j) => (
                  <button
                    key={j}
                    type="button"
                    data-dot=""
                    aria-label={THEMES[j].title}
                    aria-pressed={j === k}
                    ref={(el) => {
                      dots.current[`${k}:${j}`] = el
                    }}
                    onClick={() => j !== k && go(j)}
                  >
                    <span />
                  </button>
                ))}
              </div>
            </div>
          </dialog>
        )
      })}
    </div>
  )
}
