'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { THEME_ORDER, THEMES, TILE_ORDER, tileOf, type ThemeKey } from '@/data/themes'
import { GLYPH_PATH, ICONS } from '@/components/sections/heroShared'

/**
 * The hero's four tiles: the logo's E · C · C · E. Cognition, Culture and Education are
 * research themes; clicking a bubble opens a panel anchored to that tile's outer corner of
 * the 2×2, so the other two edges show the neighbouring tiles peeking out. Engineering is the
 * setting, so its tile has no bubble and no panel.
 *
 * The panel is a NON-MODAL <dialog> opened with show() (not the top layer): it must
 * scroll with the page and sit exactly over the grid. Native <dialog> doesn't close
 * on Esc or outside-click when non-modal, so those are handled here.
 */

type Pending = { kind: 'bubble'; key: ThemeKey } | { kind: 'dot'; id: string } | null

export default function HeroTiles() {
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
    <div className="hero-tiles" data-open={open ?? undefined}>
      {TILE_ORDER.map((k, i) => {
        const t = tileOf(k)
        const theme = k === 'engineering' ? null : THEMES[k]
        return (
          <div key={k} className={`hero-tile hero-tile--${k}`} style={{ '--i': i } as CSSProperties}>
            <svg viewBox="0 0 300 340" aria-hidden="true" focusable="false">
              <path d={GLYPH_PATH[k]} />
            </svg>
            <span className="hero-tile-label">{t.word}</span>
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
                aria-controls={`tile-panel-${theme.key}`}
                onClick={() => setOpen(theme.key)}
              >
                {ICONS[theme.key]}
              </button>
            )}
          </div>
        )
      })}

      {THEME_ORDER.map((k) => {
        const t = THEMES[k]
        return (
          <dialog
            key={k}
            id={`tile-panel-${k}`}
            className={`hero-panel hero-panel--${k}`}
            aria-labelledby={`tile-panel-${k}-title`}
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
            <h2 id={`tile-panel-${k}-title`}>{t.title}</h2>
            <p className="hero-panel-desc">{t.short}</p>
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
