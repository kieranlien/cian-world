// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { setLocale } from '../i18n'
import { BrowserApp, parseBrowserAddress } from './BrowserApp'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

describe('browser address entry', () => {
  it.each([
    [' threejs.org ', 'https://threejs.org/'],
    ['https://example.org/path?q=1#part', 'https://example.org/path?q=1#part'],
    ['//example.org', 'https://example.org/'],
    ['example.org:8443/docs', 'https://example.org:8443/docs'],
    ['localhost:5188/page', 'http://localhost:5188/page'],
    ['127.0.0.1:5188', 'http://127.0.0.1:5188/'],
    ['roomos://bookmarks', 'roomos://bookmarks'],
  ])('normalizes %s', (value, expected) => expect(parseBrowserAddress(value)).toBe(expected))

  it.each(['', 'not a link', 'javascript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'file:///etc/passwd', 'ftp://example.org', 'https://user:secret@example.org', 'https://'])
    ('rejects invalid or unsupported address %s', value => expect(parseBrowserAddress(value)).toBeNull())
})
