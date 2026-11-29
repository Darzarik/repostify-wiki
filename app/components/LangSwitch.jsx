'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LOCALES = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'ru', short: 'RU', name: 'Русский' },
  { code: 'uk', short: 'UK', name: 'Українська' },
  { code: 'es', short: 'ES', name: 'Español' },
  { code: 'pt', short: 'PT', name: 'Português (BR)' },
  { code: 'de', short: 'DE', name: 'Deutsch' },
  { code: 'fr', short: 'FR', name: 'Français' },
  { code: 'tr', short: 'TR', name: 'Türkçe' },
  { code: 'pl', short: 'PL', name: 'Polski' },
  { code: 'ja', short: 'JA', name: '日本語' },
]

const LOCALE_REGEX = /^\/(en|ru|uk|es|pt|de|fr|tr|pl|ja)(?=\/|$)/

export function LangSwitch({ currentLang }) {
  const pathname = usePathname() || `/${currentLang}/`
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  const activeLocale = LOCALES.find((item) => item.code === currentLang) || LOCALES[0]

  useEffect(() => {
    document.documentElement.lang = currentLang
  }, [currentLang])

  useEffect(() => {
    if (!open) return
    function onPointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  function buildHref(targetLang) {
    if (LOCALE_REGEX.test(pathname)) {
      return pathname.replace(LOCALE_REGEX, `/${targetLang}`)
    }
    return `/${targetLang}/`
  }

  return (
    <div className="rp-lang-menu" ref={containerRef}>
      <button
        type="button"
        className="rp-lang-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Language"
      >
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
        <span>{activeLocale.short}</span>
        <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true" className={open ? 'rp-chevron rp-chevron-open' : 'rp-chevron'}>
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" />
        </svg>
      </button>

      {open ? (
        <div className="rp-lang-dropdown" role="menu">
          {LOCALES.map((item) => {
            const isActive = item.code === activeLocale.code
            return (
              <Link
                key={item.code}
                href={buildHref(item.code)}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={isActive ? 'rp-lang-item rp-lang-item-active' : 'rp-lang-item'}
              >
                <span className="rp-lang-item-name">{item.name}</span>
                <span className="rp-lang-item-code">{item.short}</span>
              </Link>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
