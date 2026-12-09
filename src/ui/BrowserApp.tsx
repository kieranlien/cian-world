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
