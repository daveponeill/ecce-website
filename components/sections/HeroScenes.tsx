'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { THEME_ORDER, THEMES, TILE_ORDER, tileOf, type ThemeKey } from '@/data/themes'
import { SCENE_ART, SceneArcs } from '@/components/sections/HeroArt'
import { GLYPH_PATH, ICONS } from '@/components/sections/heroShared'

/**
 * The hero band: four scenes in the order of the logo's E · C · C · E. Cognition, Culture and
 * Education each have an icon bubble that opens a panel; Engineering is the setting, so its
 * scene has no bubble and no panel.
 *
 * Wide screens: one row edge to edge; the panel covers 90% of the scene it belongs to.
 * Narrower screens: a 2×2 grid; the panel grows out of that scene's outer corner and covers 90% of the grid.
 *
 * The panel is a NON-MODAL <dialog> opened with show() (not the top layer): it must
 * scroll with the page and sit exactly over the band. Native <dialog> doesn't close
 * on Esc or outside-click when non-modal, so those are handled here.
 */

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
      {TILE_ORDER.map((k, i) => {
        const t = tileOf(k)
        const theme = k === 'engineering' ? null : THEMES[k]
        return (
          <div
            key={k}
            className={`hero-scene hero-scene--${k}`}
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
            {theme && (
              <button
                type="button"
                className="hero-bubble"
                ref={(el) => {
                  bubbles.current[theme.key] = el
                }}
                aria-label={`${theme.title}: learn more`}
                aria-haspopup="dialog"
                aria-expanded={open === theme.key}
                aria-controls={`hero-panel-${theme.key}`}
                onClick={() => setOpen(theme.key)}
              >
                {ICONS[theme.key]}
              </button>
            )}
          </div>
        )
      })}

      <SceneArcs />

      {THEME_ORDER.map((k) => {
        const t = THEMES[k]
        return (
          <dialog
            key={k}
            style={{ '--i': TILE_ORDER.indexOf(k) } as CSSProperties}
            id={`hero-panel-${k}`}
            className={`hero-panel hero-panel--${k}`}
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
