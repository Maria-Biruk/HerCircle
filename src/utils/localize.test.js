import { describe, expect, it } from 'vitest'
import { localize, t } from './localize.js'

describe('localize', () => {
  it('returns Amharic when present', () => {
    expect(localize({ en: 'Hello', am: 'ሰላም' }, 'am')).toEqual({
      text: 'ሰላም',
      usedFallback: false,
    })
  })

  it('falls back to English when Amharic is empty', () => {
    expect(localize({ en: 'Hello', am: '' }, 'am')).toEqual({
      text: 'Hello',
      usedFallback: true,
    })
  })
})

describe('t', () => {
  const strings = {
    en: { greeting: 'Hello' },
    am: { greeting: '' },
  }

  it('falls back and flags missing Amharic', () => {
    expect(t(strings, 'greeting', 'am')).toEqual({
      text: 'Hello',
      usedFallback: true,
    })
  })
})
