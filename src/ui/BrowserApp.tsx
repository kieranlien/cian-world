import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getSite } from '../content/site'
import { useLocale } from '../i18n'

const HOME = 'roomos://bookmarks'

export function parseBrowserAddress(raw: string): string | null {
  const value = raw.trim()
  if (value === HOME) return HOME
  if (!value || /\s/.test(value)) return null
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?(?:\/|$)/i.test(value)
  const hostWithPort = /^[^/:]+:\d+(?:[/?#]|$)/.test(value)
  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(value) && !local && !hostWithPort
  try {
    const url = new URL(hasScheme ? value : `${local ? 'http:' : 'https:'}//${value.replace(/^\/\//, '')}`)
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return null
    if (!url.hostname.includes('.') && url.hostname !== 'localhost' && url.hostname !== '[::1]') return null
    return url.href
  } catch {
    return null
  }
}

export function BrowserApp() {
  const { t } = useTranslation()
  const site = getSite(useLocale())
  const [history, setHistory] = useState({ entries: [HOME], index: 0 })
  const current = history.entries[history.index]
  const isHome = current === HOME
  const [address, setAddress] = useState(HOME)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    if (!loading) return
    // Cross-origin frames do not reliably report failure. Never leave a loading indicator stuck.
    const timeout = window.setTimeout(() => setLoading(false), 10_000)
    return () => window.clearTimeout(timeout)
  }, [loading, current, revision])

  const visit = (raw: string) => {
    const url = parseBrowserAddress(raw)
    if (!url) { setError(true); return }
    setError(false)
    setAddress(url)
    setLoading(url !== HOME)
    if (url === current) {
      setRevision(value => value + 1)
    } else {
      setHistory(previous => ({
        entries: [...previous.entries.slice(0, previous.index + 1), url],
        index: previous.index + 1,
      }))
    }
  }

  const go = (direction: -1 | 1) => {
    const index = history.index + direction
    if (index < 0 || index >= history.entries.length) return
    setHistory(previous => ({ ...previous, index }))
    setAddress(history.entries[index])
    setError(false)
    setLoading(history.entries[index] !== HOME)
  }

  return (
    <div className="browser">
      <form className="browser-toolbar" onSubmit={event => { event.preventDefault(); visit(address) }}>
        <div className="browser-navigation">
          <button type="button" onClick={() => go(-1)} disabled={history.index === 0}
            aria-label={t('browser.back')} title={t('browser.back')}>←</button>
          <button type="button" onClick={() => go(1)} disabled={history.index === history.entries.length - 1}
            aria-label={t('browser.forward')} title={t('browser.forward')}>→</button>
          <button type="button" onClick={() => visit(current)} aria-label={t('browser.reload')} title={t('browser.reload')}>↻</button>
          <button type="button" onClick={() => visit(HOME)} aria-label={t('browser.home')} title={t('browser.home')}>⌂</button>
        </div>
        <input className="browser-address" type="text" inputMode="url" aria-label={t('browser.address')}
          aria-invalid={error} aria-describedby={error ? 'browser-address-error' : undefined}
          value={address} placeholder={t('browser.placeholder')} autoComplete="off" autoCapitalize="none" spellCheck={false}
          onChange={event => { setAddress(event.target.value); setError(false) }}
          onFocus={event => event.currentTarget.select()}
          onKeyDown={event => {
            if (event.key === 'Escape') { event.stopPropagation(); setAddress(current); setError(false) }
          }} />
        <button className="browser-go" type="submit">{t('browser.go')}</button>
      </form>
      {error && <p id="browser-address-error" className="browser-error" role="alert">{t('browser.invalidAddress')}</p>}
      <div className="browser-viewport">
        {isHome ? (
          <div className="browser-home">
            <div className="browser-home-icon" aria-hidden="true">🌐</div>
            <h2>{t('browser.welcome')}</h2>
            <p className="muted">{t('browser.intro')}</p>
            <div className="bookmarks">
              {site.links.map(link => link.url.startsWith('mailto:') ? (
                <a key={link.id} className="bookmark" href={link.url}>
                  <span className="bm-icon" aria-hidden="true">{link.icon}</span><span>{link.name}</span>
                </a>
              ) : (
                <button key={link.id} type="button" className="bookmark" onClick={() => visit(link.url)}>
                  <span className="bm-icon" aria-hidden="true">{link.icon}</span><span>{link.name}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {loading && <div className="browser-loading" role="status">{t('browser.loading')}</div>}
            <iframe key={`${history.index}:${current}:${revision}`} className="browser-frame" src={current}
              title={t('browser.pageTitle', { url: current })} referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-forms allow-same-origin" allow="fullscreen"
              onLoad={() => setLoading(false)} />
          </>
        )}
      </div>
      {!isHome && <div className="browser-footer">
        <span>{t('browser.embedHint')}</span>
        <a href={current} target="_blank" rel="noopener noreferrer">{t('browser.openExternal')} ↗</a>
      </div>}
    </div>
  )
}
