import { describe, expect, it } from 'vitest'
import { getDemoRoutePreview } from './routePreviews.js'

describe('getDemoRoutePreview', () => {
  it('returns route preview config for EWLA and hospital One-Stop Centers', () => {
    const ewla = getDemoRoutePreview({
      id: 'ewla-legal-services',
      type: 'legal_aid',
      category: 'legal',
    })
    expect(ewla?.variant).toBe('ewla')

    const gandhi = getDemoRoutePreview({
      id: 'hospital-one-stop-centers',
      type: 'one_stop_center',
      category: 'medical',
    })
    expect(gandhi?.variant).toBe('gandhi')
    expect(gandhi?.title.en).toBe('Gandhi Memorial Hospital (One-Stop Center)')
  })

  it('never returns a route preview for shelter or protection records', () => {
    expect(
      getDemoRoutePreview({
        id: 'ewla-legal-services',
        type: 'shelter',
        category: 'protection',
      }),
    ).toBeNull()
    expect(
      getDemoRoutePreview({
        id: 'talita-rise-up-safe-house',
        type: 'shelter',
        category: 'protection',
      }),
    ).toBeNull()
  })

  it('returns null for services without a route preview', () => {
    expect(
      getDemoRoutePreview({
        id: 'hawassa-one-stop-center',
        type: 'one_stop_center',
        category: 'medical',
      }),
    ).toBeNull()
    expect(getDemoRoutePreview(null)).toBeNull()
  })
})
