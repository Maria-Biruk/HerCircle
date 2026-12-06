import { isShelterLike } from './services.js'

const ROUTE_PREVIEWS = {
  'ewla-legal-services': {
    id: 'ewla-legal-services',
    variant: 'ewla',
    buttonLabelKey: 'route_preview_button',
    title: {
      en: 'Ethiopian Women Lawyers Association (EWLA)',
      am: 'የኢትዮጵያ የሕግ ባለሙያ ሴቶች ማኅበር (EWLA)',
    },
    subtitle: {
      en: 'Near Fitawrari Damtew St • Approx. 3 min (240 m)',
      am: 'ከፊታውራሪ ዳምጠው መንገድ አቅራቢያ • በግምት 3 ደቂቃ (240 ሜትር)',
    },
  },
  'hospital-one-stop-centers': {
    id: 'gandhi-one-stop-center',
    variant: 'gandhi',
    buttonLabelKey: 'route_preview_button_gandhi',
    title: {
      en: 'Gandhi Memorial Hospital (One-Stop Center)',
      am: 'ጋንዲ መታሰቢያ ሆስፒታል (One-Stop Center)',
    },
    subtitle: {
      en: 'Ras Desta Damtew St • Approx. 4 min (320 m) Walk from Stadium',
      am: 'ራስ ደስታ ዳምጠው መንገድ • ከስታዲየም በእግር በግምት 4 ደቂቃ (320 ሜትር)',
    },
  },
}

/**
 * Returns illustrative demo route preview metadata for eligible non-shelter services.
 * Shelters must never expose address, map, or route previews.
 */
export function getDemoRoutePreview(service) {
  if (!service || typeof service !== 'object') return null
  if (isShelterLike(service)) return null
  return ROUTE_PREVIEWS[service.id] ?? null
}
