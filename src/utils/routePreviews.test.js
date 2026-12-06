import { describe, expect, it } from 'vitest'
import { getDemoRoutePreview } from './routePreviews.js'

describe('getDemoRoutePreview', () => {
  it('returns route preview config for EWLA, One-Stop Centers, and non-shelter organizations', () => {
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

    const newa = getDemoRoutePreview({
      id: 'newa',
      type: 'other',
      category: 'psychosocial',
    })
    expect(newa?.variant).toBe('newa')
    expect(newa?.mapUrl).toContain('google.com/maps')

    const setaweet = getDemoRoutePreview({
      id: 'setaweet',
      type: 'psychosocial',
      category: 'psychosocial',
    })
    expect(setaweet?.variant).toBe('setaweet')
    expect(setaweet?.mapUrl).toContain('google.com/maps')

    const coc = getDemoRoutePreview({
      id: 'center-of-concern',
      type: 'psychosocial',
      category: 'psychosocial',
    })
    expect(coc?.variant).toBe('coc')
    expect(coc?.mapUrl).toContain('google.com/maps')

    const mums = getDemoRoutePreview({
      id: 'mums-for-mums',
      type: 'psychosocial',
      category: 'psychosocial',
    })
    expect(mums?.variant).toBe('mums')
    expect(mums?.mapUrl).toContain('google.com/maps')
  })

  it('never returns a route preview for shelter or protection records', () => {
    for (const id of [
      'ewla-legal-services',
      'talita-rise-up-safe-house',
      'awsad',
      'enws',
      'oprifs',
    ]) {
      expect(
        getDemoRoutePreview({
          id,
          type: 'shelter',
          category: 'protection',
        }),
      ).toBeNull()
    }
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
