import { describe, expect, it } from 'vitest'
import {
  getPublishedCardsForPillar,
  previewFromBody,
} from './infoCards.js'

describe('getPublishedCardsForPillar', () => {
  const data = {
    cards: [
      { id: 'a', pillar: 'know_your_rights', publish: true },
      { id: 'b', pillar: 'know_your_rights', publish: false },
      { id: 'c', pillar: 'understand_your_options', publish: true },
    ],
  }

  it('returns only published cards for the pillar', () => {
    expect(getPublishedCardsForPillar(data, 'know_your_rights')).toEqual([
      { id: 'a', pillar: 'know_your_rights', publish: true },
    ])
  })
})

describe('previewFromBody', () => {
  it('returns short text unchanged', () => {
    expect(previewFromBody('Short body.')).toBe('Short body.')
  })

  it('truncates long text without inventing words', () => {
    const body =
      'Gender-based violence (GBV) is violence directed at a person because of their gender. It includes physical, sexual, emotional, and economic abuse.'
    const preview = previewFromBody(body, 60)
    expect(preview.endsWith('…')).toBe(true)
    expect(body.startsWith(preview.slice(0, -1).trimEnd())).toBe(true)
  })
})
