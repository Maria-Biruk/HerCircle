import { describe, expect, it } from 'vitest'
import {
  filterServices,
  getAvailableCategories,
  getDirectoryServices,
  getRegionsForCategory,
  getServiceLocationLabel,
  isShelterLike,
} from './services.js'

const sample = [
  {
    id: 'a',
    category: 'legal',
    coverage: 'national',
    region: null,
    city: null,
    type: 'legal_hotline',
    is_published: true,
  },
  {
    id: 'b',
    category: 'medical',
    coverage: 'regional',
    region: 'Sidama',
    city: 'Hawassa',
    type: 'one_stop_center',
    is_published: true,
  },
  {
    id: 'c',
    category: 'protection',
    coverage: 'regional',
    region: 'Sidama',
    city: 'Hawassa',
    type: 'shelter',
    is_published: true,
  },
]

describe('getAvailableCategories', () => {
  it('returns MVP order for categories present', () => {
    expect(getAvailableCategories(sample)).toEqual([
      'medical',
      'legal',
      'protection',
    ])
  })
})

describe('getRegionsForCategory', () => {
  it('includes national and regional labels', () => {
    expect(getRegionsForCategory(sample, 'legal')).toEqual(['national'])
    expect(getRegionsForCategory(sample, 'medical')).toEqual(['Sidama'])
  })
})

describe('filterServices', () => {
  it('includes national services for a regional pick', () => {
    const mixed = [
      ...sample,
      {
        id: 'd',
        category: 'medical',
        coverage: 'national',
        region: null,
        type: 'hospital',
      },
    ]
    const results = filterServices(mixed, 'medical', 'Sidama')
    expect(results.map((s) => s.id).sort()).toEqual(['b', 'd'])
  })
})

describe('shelter location', () => {
  it('withholds city for shelters', () => {
    expect(isShelterLike(sample[2])).toBe(true)
    expect(getServiceLocationLabel(sample[2], 'National')).toBe('Sidama')
    expect(getServiceLocationLabel(sample[1], 'National')).toBe(
      'Hawassa, Sidama',
    )
  })
})

describe('getDirectoryServices', () => {
  it('hides unpublished services outside demo mode', () => {
    const data = {
      services: [
        { id: 'pub', is_published: true },
        { id: 'hide', is_published: false },
      ],
    }
    expect(getDirectoryServices(data).map((s) => s.id)).toEqual(['pub'])
    expect(getDirectoryServices(data, { demoMode: true }).map((s) => s.id)).toEqual([
      'pub',
      'hide',
    ])
  })
})
