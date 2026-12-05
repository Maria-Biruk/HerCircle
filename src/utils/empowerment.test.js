import { describe, expect, it } from 'vitest'
import {
  filterResourcesByInterests,
  getInterestCategories,
  getPublishedResources,
  getResourcesForDisplay,
} from './empowerment.js'

const data = {
  categories: [
    { id: 'vocational', name: { en: 'Vocational' } },
    { id: 'digital_skills', name: { en: 'Digital' } },
  ],
  resources: [
    { id: 'a', category: 'vocational', is_published: true },
    { id: 'b', category: 'digital_skills', is_published: false },
    { id: 'c', category: 'financial_literacy', is_published: true },
  ],
}

describe('empowerment helpers', () => {
  it('reads categories from data', () => {
    expect(getInterestCategories(data)).toHaveLength(2)
  })

  it('returns only published resources', () => {
    expect(getPublishedResources(data).map((r) => r.id)).toEqual(['a', 'c'])
  })

  it('filters by selected interests', () => {
    const published = getPublishedResources(data)
    expect(
      filterResourcesByInterests(published, ['vocational']).map((r) => r.id),
    ).toEqual(['a'])
    expect(filterResourcesByInterests(published, [])).toEqual([])
  })

  it('includes unpublished resources only in demo mode', () => {
    expect(getResourcesForDisplay(data, { demoMode: false }).map((r) => r.id)).toEqual([
      'a',
      'c',
    ])
    expect(getResourcesForDisplay(data, { demoMode: true }).map((r) => r.id)).toEqual([
      'a',
      'b',
      'c',
    ])
  })
})
