import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8')

function luminance(token: string) {
  const hex = css.match(new RegExp(`--ui-${token}\\s*:\\s*#([0-9a-f]{6})\\s*;`, 'i'))?.[1]
  if (!hex) throw new Error(`Expected an sRGB hex color for --ui-${token}`)
  const [r, g, b] = [0, 2, 4].map(offset => {
    const channel = parseInt(hex.slice(offset, offset + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

it.each([
  ['muted', 'paper'],
  ['muted', 'paper-line'],
  ['muted', 'accent-soft'],
  ['muted', 'primary'],
  ['link', 'paper'],
  ['link', 'paper-line'],
  ['link', 'accent-soft'],
  ['field-invalid', 'accent-soft'],
])('keeps %s text on %s at or above 4.5:1', (text, background) => {
  const a = luminance(text)
  const b = luminance(background)
  expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toBeGreaterThanOrEqual(4.5)
})
