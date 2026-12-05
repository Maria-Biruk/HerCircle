import { canShowCallButton } from './canShowCallButton.js'
import { getServiceLocationLabel, isShelterLike } from './services.js'

/**
 * Map a services.json (or demo) record into the prototype directory card shape.
 * Shelter-like records never expose city/street — region only + withheld note.
 */
export function mapServiceToProvider(service, { nationalLabel = 'National' } = {}) {
  if (!service || typeof service !== 'object') return null

  const shelter = isShelterLike(service)
  const nameEn =
    typeof service.name === 'object' ? service.name?.en || '' : String(service.name || '')
  const nameAm =
    typeof service.name === 'object' ? service.name?.am || nameEn : nameEn
  const descEn =
    typeof service.description === 'object'
      ? service.description?.en || ''
      : String(service.description || '')
  const descAm =
    typeof service.description === 'object'
      ? service.description?.am || descEn
      : descEn

  const category = service.category || 'other'
  // Prototype filter chips use medical | psychosocial | legal | shelter | empowerment
  const categoryMap = {
    medical: 'medical',
    legal: 'legal',
    psychosocial: 'psychosocial',
    protection: 'shelter',
    empowerment: 'empowerment',
  }
  const chipCategory = categoryMap[category] || category
  const categories = shelter
    ? ['shelter', chipCategory].filter((v, i, a) => a.indexOf(v) === i)
    : [chipCategory]

  let locationDisplay = getServiceLocationLabel(service, nationalLabel)
  if (shelter) {
    locationDisplay = locationDisplay
      ? `${locationDisplay} (Exact street address withheld for safety)`
      : 'Exact street address withheld for safety'
  }

  const isDemo = service.status === 'demo'
  const showCall = canShowCallButton(service)

  let verificationStatus = 'pending'
  if (isDemo) verificationStatus = 'demo_approved'
  else if (service.status === 'verified') verificationStatus = 'verified_field'

  const contactPendingNote =
    'Contact details pending verification. Confirm with the organization before visiting.'

  // Keep chip labels stable with the prototype directory filters
  let regionLabel = 'Ethiopia'
  if (service.coverage === 'national') {
    regionLabel = 'National'
  } else if (service.region === 'Sidama' || service.city === 'Hawassa') {
    regionLabel = 'Sidama / Hawassa'
  } else if (service.city === 'Addis Ababa' || service.region === 'Addis Ababa') {
    regionLabel = 'Addis Ababa'
  } else if (service.region === 'Oromia' || service.city === 'Adama') {
    regionLabel = 'Oromia'
  } else if (typeof service.region === 'string' && service.region.trim()) {
    regionLabel = service.region
  }

  return {
    id: service.id,
    name: nameEn,
    nameAm: nameAm || nameEn,
    region: regionLabel,
    categories,
    shortDesc: descEn || null,
    shortDescAm: descAm || null,
    services: Array.isArray(service.services) ? service.services : [],
    locationDisplay,
    publicContact: showCall ? service.phone : null,
    phone: service.phone ?? null,
    status: service.status,
    is_published: service.is_published === true,
    verification: service.verification || {},
    contactNote: showCall
      ? null
      : service.verification?.source_note || contactPendingNote,
    contactNoteAm: showCall
      ? null
      : 'የመገናኛ ዝርዝሮች በማረጋገጥ ላይ ናቸው።',
    hours: service.hours || null,
    languages: Array.isArray(service.languages) ? service.languages : [],
    verificationStatus,
    lastVerified:
      service.verification?.contact_confirmed_on ||
      service.verification?.documents_checked_on ||
      null,
    source: service.verification?.source_note || null,
    isDemoRecord: isDemo,
    isPublished: service.is_published === true,
    _raw: service,
  }
}
