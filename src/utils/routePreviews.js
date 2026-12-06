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
    mapUrl: null,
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
    mapUrl: null,
  },
  newa: {
    id: 'newa',
    variant: 'newa',
    buttonLabelKey: 'route_preview_button',
    title: {
      en: "Network of Ethiopian Women's Associations (NEWA)",
      am: 'የኢትዮጵያ የሴቶች ማኅበራት መረብ (NEWA)',
    },
    subtitle: {
      en: 'Kebele 24 (in front of Gibson Academy), Addis Ababa',
      am: 'ቀበሌ 24 (ከጊብሰን አካዳሚ ፊት ለፊት)፣ አዲስ አበባ',
    },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Network+of+Ethiopian+Women%27s+Associations+Addis+Ababa',
  },
  setaweet: {
    id: 'setaweet',
    variant: 'setaweet',
    buttonLabelKey: 'route_preview_button',
    title: {
      en: 'Setaweet Movement',
      am: 'ሴታዊት ንቅናቄ (Setaweet Movement)',
    },
    subtitle: {
      en: 'Hayahulet (22) area, Comet Building, 3rd Floor, Addis Ababa',
      am: 'ሀያሁለት (22) አካባቢ፣ ኮሜት ሕንፃ 3ኛ ፎቅ፣ አዲስ አበባ',
    },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Setaweet+Movement+Addis+Ababa',
  },
  'center-of-concern': {
    id: 'center-of-concern',
    variant: 'coc',
    buttonLabelKey: 'route_preview_button',
    title: {
      en: 'Center of Concern (CoC)',
      am: 'ሴንተር ኦፍ ኮንሰርን (CoC)',
    },
    subtitle: {
      en: 'Hawassa HQ (plus Liaison Office in Addis Ababa)',
      am: 'ሀዋሳ ዋና ቢሮ (እና በአዲስ አበባ የግንኙነት ቢሮ)',
    },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Center+of+Concern+Hawassa+Ethiopia',
  },
  'mums-for-mums': {
    id: 'mums-for-mums',
    variant: 'mums',
    buttonLabelKey: 'route_preview_button',
    title: {
      en: 'Mums for Mums',
      am: 'ማምስ ፎር ማምስ (Mums for Mums)',
    },
    subtitle: {
      en: 'Mekelle, Tigray',
      am: 'መቐለ፣ ትግራይ',
    },
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Mums+for+Mums+Mekelle+Ethiopia',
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
