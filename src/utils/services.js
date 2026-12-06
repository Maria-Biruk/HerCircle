/**
 * Published services only (public directory).
 */
export function getPublishedServices(data) {
  const services = Array.isArray(data?.services) ? data.services : []
  return services.filter((service) => service.is_published === true)
}

/**
 * Directory listing for Guided Support Discovery.
 * Demo mode may include unpublished fictional records from data/demo/.
 */
export function getDirectoryServices(data, { demoMode = false } = {}) {
  const services = Array.isArray(data?.services) ? data.services : []
  if (demoMode) return services
  return services.filter((service) => service.is_published === true)
}

/**
 * Unique categories present in published services, stable order from MVP.
 */
export function getAvailableCategories(services) {
  const order = ['medical', 'legal', 'psychosocial', 'protection']
  const present = new Set(
    services.map((service) => service.category).filter(Boolean),
  )
  return order.filter((category) => present.has(category))
}

/**
 * Regions available for a category. National coverage is represented as 'national'.
 * Only regions that appear on published records for that category (plus national if any).
 */
export function getRegionsForCategory(services, category) {
  const inCategory = services.filter((service) => service.category === category)
  const regions = new Set()
  let hasNational = false

  for (const service of inCategory) {
    if (service.coverage === 'national') {
      hasNational = true
    }
    if (typeof service.region === 'string' && service.region.trim() !== '') {
      regions.add(service.region)
    }
  }

  const list = [...regions].sort((a, b) => a.localeCompare(b))
  if (hasNational) {
    list.unshift('national')
  }
  return list
}

/**
 * Match category + region. National services are included for any regional selection.
 */
export function filterServices(services, category, regionKey) {
  return services.filter((service) => {
    if (service.category !== category) return false
    if (regionKey === 'national') {
      return service.coverage === 'national'
    }
    if (service.coverage === 'national') return true
    return service.region === regionKey
  })
}

/**
 * Shelter / protection listings never show street address; city is also withheld.
 */
const REGION_IDS = [
  ['national', (service) => service.coverage === 'national'],
  ['sidama', (service) => service.region === 'Sidama' || service.city === 'Hawassa'],
  ['addis', (service) => service.city === 'Addis Ababa' || service.region === 'Addis Ababa'],
  ['oromia', (service) => service.region === 'Oromia' || service.city === 'Adama'],
]

/** Stable region chip id for the directory and guided discovery. */
export function serviceRegionId(service) {
  if (!service) return 'all'
  for (const [id, match] of REGION_IDS) {
    if (match(service)) return id
  }
  if (typeof service.region === 'string' && service.region.trim()) {
    return service.region
  }
  return 'all'
}

export const REGION_LABEL_KEYS = {
  all: 'filter_all_regions',
  national: 'region_national',
  sidama: 'region_sidama',
  addis: 'region_addis',
  oromia: 'region_oromia',
}

export function isShelterLike(service) {
  return service?.type === 'shelter' || service?.category === 'protection'
}

/**
 * Team-supplied contact lines. Shelters never expose an address line.
 * These are not a verified call button.
 */
export function getSuppliedContacts(service) {
  const rows = Array.isArray(service?.contacts) ? service.contacts : []
  const shelter = isShelterLike(service)
  return rows.filter((row) => {
    if (!row || typeof row.value !== 'string' || row.value.trim() === '') return false
    if (shelter && row.kind === 'address') return false
    return true
  })
}

export function getServiceLocationLabel(service, nationalLabel) {
  if (!service) return ''
  if (service.coverage === 'national') {
    return nationalLabel
  }
  if (isShelterLike(service)) {
    return typeof service.region === 'string' ? service.region : ''
  }
  const parts = [service.city, service.region].filter(
    (part) => typeof part === 'string' && part.trim() !== '',
  )
  return parts.join(', ')
}
