import {
  CheckCircle2,
  MapPin,
  PhoneCall,
  PhoneOff,
} from 'lucide-react'
import { canShowCallButton } from '../utils/canShowCallButton.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import { getDemoRoutePreview } from '../utils/routePreviews.js'
import {
  getServiceLocationLabel,
  getSuppliedContacts,
  isShelterLike,
} from '../utils/services.js'
import { DemoRoutePreviewCard } from './DemoRoutePreviewCard.jsx'
import { VerificationBadge } from './VerificationBadge.jsx'

const TYPE_KEYS = {
  legal_hotline: 'service_type_legal_hotline',
  legal_aid: 'service_type_legal_aid',
  one_stop_center: 'service_type_one_stop_center',
  psychosocial: 'service_type_psychosocial',
  shelter: 'service_type_shelter',
  hospital: 'service_type_hospital',
  other: 'service_type_other',
}

function formatDate(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  return value
}

function websiteHref(value) {
  const trimmed = value.trim()
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

/**
 * Organization / place profile (One-Stop Center, shelter, hotline, etc.).
 */
export function ServiceCard({ service, feedbackMailto }) {
  const { language, t } = useLanguage()
  const name = localize(service.name, language)
  const description = localize(service.description, language)
  const showCall = canShowCallButton(service)
  const nationalLabel = t('national_services').text
  const location = getServiceLocationLabel(service, nationalLabel)
  const typeKey = TYPE_KEYS[service.type]
  const typeLabel = typeKey ? t(typeKey).text : service.type
  const docsDate = formatDate(service.verification?.documents_checked_on)
  const contactDate = formatDate(service.verification?.contact_confirmed_on)
  const verifiedDate = contactDate || docsDate
  const offered = Array.isArray(service.services)
    ? service.services.filter((s) => typeof s === 'string' && s.trim())
    : []
  const languages = Array.isArray(service.languages)
    ? service.languages.filter((s) => typeof s === 'string' && s.trim())
    : []
  const hours =
    typeof service.hours === 'string' && service.hours.trim()
      ? service.hours
      : null
  const isDemo = service.status === 'demo'
  const isVerified = service.status === 'verified'
  const shelter = isShelterLike(service)
  const suppliedContacts = getSuppliedContacts(service)
  const routePreview = shelter ? null : getDemoRoutePreview(service)
  const badgeStatus = isDemo ? 'demo' : isVerified ? 'verified' : 'pending'

  const reportLabel = t('report_incorrect').text
  const reportHref = feedbackMailto
    ? `mailto:${feedbackMailto}?subject=${encodeURIComponent(
      `Incorrect information: ${service.id}`,
    )}`
    : null

  let approachNote = t('contact_pending').text
  if (showCall) {
    approachNote = t('call_note').text
  } else if (shelter) {
    approachNote = t('shelter_approach_note').text
  } else if (service.direct_access_allowed === true) {
    approachNote = t('direct_access_yes_note').text
  }

  return (
    <article
      className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-4 min-w-0"
      lang={language === 'am' ? 'am' : undefined}
      aria-label={name.text}
    >
      {isDemo ? (
        <p
          className="text-[10px] font-bold uppercase tracking-wide text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2"
          role="status"
        >
          {t('concept_demo_banner').text}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <VerificationBadge status={badgeStatus} />
        {verifiedDate ? (
          <span className="text-[10px] text-stone-500">
            {t('status_verified').text}: {verifiedDate}
          </span>
        ) : null}
      </div>

      {typeLabel ? (
        <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FDECE0] text-[#9A3412]">
          {typeLabel}
        </span>
      ) : null}

      <h1 className="text-lg font-black text-[#1F1F1F] leading-snug break-words">
        {name.text}
      </h1>

      {location || shelter ? (
        <p className="text-xs text-[#5C524B] flex items-start gap-1.5">
          <MapPin className="w-4 h-4 text-[#E85D04] shrink-0" aria-hidden="true" />
          <span>
            {shelter ? t('shelter_address_withheld').text : location}
          </span>
        </p>
      ) : null}

      {description.text ? (
        <p className="text-xs text-[#1F1F1F] leading-relaxed break-words">
          {description.text}
        </p>
      ) : null}

      {offered.length > 0 ? (
        <div className="space-y-2">
          <div className="text-xs font-extrabold text-[#1F1F1F]">
            {t('services_offered').text}
          </div>
          <ul className="space-y-1.5 list-none p-0 m-0">
            {offered.map((srv) => (
              <li
                key={srv}
                className="p-2.5 rounded-xl bg-[#FDF7F2] text-xs text-[#1F1F1F] flex items-start gap-2"
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#E85D04] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="break-words">{srv}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs space-y-1.5 text-[#5C524B]">
        <div>
          <strong className="text-[#1F1F1F]">{t('intake_hours').text}:</strong>{' '}
          {hours || t('not_confirmed').text}
        </div>
        <div>
          <strong className="text-[#1F1F1F]">{t('languages_label').text}:</strong>{' '}
          {languages.length > 0 ? languages.join(', ') : t('not_confirmed').text}
        </div>
        {docsDate ? (
          <div>
            <strong className="text-[#1F1F1F]">{t('documents_checked').text}:</strong>{' '}
            {docsDate}
          </div>
        ) : null}
        <div>
          <strong className="text-[#1F1F1F]">{t('contact_confirmed').text}:</strong>{' '}
          {contactDate || t('not_confirmed').text}
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#FDECE0]/80 border border-[#E85D04]/25 space-y-2.5">
        <div className="text-xs font-extrabold text-[#1F1F1F]">
          {t('how_to_approach').text}
        </div>
        <p className="text-xs text-[#5C524B] leading-relaxed">{approachNote}</p>

        {suppliedContacts.length > 0 ? (
          <ul className="space-y-1.5 list-none p-0 m-0">
            {suppliedContacts.map((row) => (
              <li
                key={`${row.kind}-${row.label}-${row.value}`}
                className="text-xs text-[#1F1F1F] break-words"
              >
                <strong>{row.label}: </strong>
                {row.kind === 'web' ? (
                  <a className="underline" href={websiteHref(row.value)}>
                    {row.value}
                  </a>
                ) : row.kind === 'email' ? (
                  <a className="underline" href={`mailto:${row.value}`}>
                    {row.value}
                  </a>
                ) : (
                  <span>{row.value}</span>
                )}
              </li>
            ))}
          </ul>
        ) : null}

        {showCall ? (
          <a
            className="flex items-center justify-center gap-2 min-h-12 p-3 rounded-xl bg-[#1F1F1F] text-white text-xs font-bold"
            href={`tel:${service.phone}`}
            aria-label={`${t('call_button').text} ${service.phone}`}
          >
            <PhoneCall className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
            <span>
              {t('call_button').text} {service.phone}
            </span>
          </a>
        ) : suppliedContacts.length === 0 ? (
          <div className="p-2.5 rounded-xl bg-white border border-[#F3DFD1] text-[11px] font-semibold text-[#5C524B] flex items-center gap-2">
            <PhoneOff className="w-4 h-4 text-[#E85D04] shrink-0" aria-hidden="true" />
            <span>{t('no_unverified_phone').text}</span>
          </div>
        ) : null}
      </div>

      {routePreview ? (
        <DemoRoutePreviewCard key={routePreview.id} preview={routePreview} />
      ) : null}

      <p className="text-[10px] text-[#5C524B] leading-relaxed">
        {t('availability_disclaimer').text}
      </p>

      {reportHref ? (
        <a
          className="block text-center text-xs font-bold text-[#9A3412] underline min-h-11 py-3"
          href={reportHref}
          aria-label={reportLabel}
        >
          {reportLabel}
        </a>
      ) : (
        <p className="text-center text-xs text-[#5C524B] py-2">{reportLabel}</p>
      )}
    </article>
  )
}
