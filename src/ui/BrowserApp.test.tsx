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

describe('RoomOS browser interactions', () => {
  let root: Root
  let host: HTMLDivElement
  const input = () => host.querySelector<HTMLInputElement>('.browser-address')!
  const frame = () => host.querySelector<HTMLIFrameElement>('iframe')
  const button = (label: string) => host.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!
  const enter = (value: string) => {
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input(), value)
      input().dispatchEvent(new Event('input', { bubbles: true }))
    })
    act(() => host.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })))
  }
  beforeEach(() => {
    window.history.replaceState({ keep: true }, '', '/?lang=zh-CN#/computer')
    act(() => setLocale('zh-CN'))
    host = document.createElement('div')
    document.body.append(host)
    root = createRoot(host)
    act(() => root.render(<BrowserApp />))
  })
  afterEach(() => { act(() => root.unmount()); host.remove() })

  it('opens entered addresses in the computer without navigating the room', () => {
    enter('example.org')
    expect(frame()?.getAttribute('src')).toBe('https://example.org/')
    expect(input().value).toBe('https://example.org/')
    expect(location.hash).toBe('#/computer')
    expect(history.state).toEqual({ keep: true })
    expect(frame()?.sandbox?.contains('allow-top-navigation')).not.toBe(true)
    expect(host.querySelector('.browser-footer a')?.getAttribute('href')).toBe('https://example.org/')
  })

  it('supports back, forward, reload, home and a new branch of address history', () => {
    enter('example.org/one'); enter('example.org/two')
    act(() => button('后退').click())
    expect(frame()?.getAttribute('src')).toBe('https://example.org/one')
    act(() => button('前进').click())
    expect(frame()?.getAttribute('src')).toBe('https://example.org/two')
    const before = frame()
    act(() => button('刷新').click())
    expect(frame()).not.toBe(before)
    act(() => button('后退').click())
    enter('example.org/three')
    expect(button('前进').disabled).toBe(true)
    act(() => button('书签首页').click())
    expect(frame()).toBeNull()
    expect(host.textContent).toContain('去网上逛逛')
    act(() => button('后退').click())
    expect(frame()?.getAttribute('src')).toBe('https://example.org/three')
  })

  it('keeps the current page when input is invalid and handles Escape locally', () => {
    enter('example.org')
    enter('javascript:alert(1)')
    expect(host.querySelector('[role="alert"]')).not.toBeNull()
    expect(frame()?.getAttribute('src')).toBe('https://example.org/')
    let escaped = false
    const handler = () => { escaped = true }
    window.addEventListener('keydown', handler)
    try {
      act(() => input().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
      expect(escaped).toBe(false)
      expect(input().value).toBe('https://example.org/')
      expect(host.querySelector('[role="alert"]')).toBeNull()
    } finally { window.removeEventListener('keydown', handler) }
  })

  it('routes web bookmarks into the frame while keeping the email action', () => {
    expect(host.querySelector('a.bookmark')?.getAttribute('href')).toBe('mailto:cianlien06@gmail.com')
    act(() => [...host.querySelectorAll<HTMLButtonElement>('button.bookmark')].find(el => el.textContent?.includes('Three.js'))!.click())
    expect(frame()?.getAttribute('src')).toBe('https://threejs.org/')
    act(() => setLocale('en'))
    expect(input().getAttribute('aria-label')).toBe('Web address')
    expect(frame()?.getAttribute('src')).toBe('https://threejs.org/')
  })
})
