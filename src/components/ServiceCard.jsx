import { CheckCircle2, MapPin, PhoneCall, PhoneOff } from 'lucide-react'
import { canShowCallButton } from '../utils/canShowCallButton.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import {
  getServiceLocationLabel,
  isShelterLike,
} from '../utils/services.js'
import { VerificationBadge } from './VerificationBadge.jsx'

const TYPE_KEYS = {
  legal_hotline: 'service_type_legal_hotline',
  one_stop_center: 'service_type_one_stop_center',
  shelter: 'service_type_shelter',
  hospital: 'service_type_hospital',
  other: 'service_type_other',
}

function formatDate(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  return value
}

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
  const sourceNote =
    typeof service.verification?.source_note === 'string'
      ? service.verification.source_note
      : null
  const sourceUrls = Array.isArray(service.verification?.source_urls)
    ? service.verification.source_urls.filter(Boolean)
    : []
  const isDemo = service.status === 'demo'
  const isVerified = service.status === 'verified'
  const shelter = isShelterLike(service)
  const servicesList = Array.isArray(service.services) ? service.services : []

  const badgeStatus = isDemo ? 'demo' : isVerified ? 'verified' : 'pending'
  const verifiedDate = contactDate || docsDate

  const reportLabel = t('report_incorrect').text
  const reportHref = feedbackMailto
    ? `mailto:${feedbackMailto}?subject=${encodeURIComponent(
        `Incorrect information: ${service.id}`,
      )}`
    : null

  return (
    <article
      className="bg-white rounded-2xl p-4 border border-[#F3DFD1] shadow-2xs space-y-2.5 min-w-0"
      lang={language === 'am' ? 'am' : undefined}
      aria-label={name.text}
    >
      {isDemo ? (
        <p
          className="text-[10px] font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1.5"
          role="status"
        >
          {t('concept_demo_banner').text}
        </p>
      ) : null}

      <div className="flex items-center justify-between gap-2 min-w-0">
        {location ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#9A3412] bg-[#FDECE0] px-2 py-0.5 rounded-md max-w-[60%] min-w-0">
            <MapPin className="w-3 h-3 text-[#E85D04] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {shelter ? t('region_label').text : t('location_label').text}:{' '}
              {location}
            </span>
          </span>
        ) : (
          <span />
        )}
        <VerificationBadge status={badgeStatus} />
      </div>

      {typeLabel ? (
        <span className="inline-flex text-[10px] font-bold text-[#5C524B] bg-[#FDF7F2] px-2 py-0.5 rounded-full">
          {typeLabel}
        </span>
      ) : null}

      <h3 className="font-bold text-sm text-[#1F1F1F] break-words">{name.text}</h3>

      {shelter ? (
        <p className="text-[11px] text-[#5C524B] leading-relaxed">
          {t('shelter_address_withheld').text}
        </p>
      ) : null}

      {description.text ? (
        <p className="text-xs text-[#5C524B] leading-relaxed break-words">
          {description.text}
        </p>
      ) : null}

      {servicesList.length > 0 ? (
        <ul className="space-y-1.5">
          {servicesList.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 p-2.5 rounded-xl bg-[#FDF7F2] text-xs text-[#1F1F1F]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E85D04] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <dl className="space-y-1.5 text-[11px] text-[#5C524B]">
        <div>
          <dt className="font-bold text-[#1F1F1F]">{t('source_label').text}</dt>
          <dd>
            {sourceNote || t('not_confirmed').text}
            {sourceUrls.length > 0 ? (
              <ul className="mt-1 space-y-0.5 break-all">
                {sourceUrls.map((url) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noreferrer" className="text-[#E85D04] font-semibold">
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </dd>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <div>
            <dt className="font-bold text-[#1F1F1F]">{t('documents_checked').text}</dt>
            <dd>{docsDate || t('not_confirmed').text}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#1F1F1F]">{t('contact_confirmed').text}</dt>
            <dd>{contactDate || t('not_confirmed').text}</dd>
          </div>
        </div>
      </dl>

      {verifiedDate ? (
        <p className="text-[10px] text-stone-500">
          {t('status_verified').text}: {verifiedDate}
        </p>
      ) : null}

      <div className="p-3 rounded-2xl bg-[#FDECE0]/80 space-y-2">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">
          {t('contact_section').text}
        </p>
        {showCall ? (
          <div className="space-y-1.5">
            <a
              href={`tel:${service.phone}`}
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#1F1F1F] text-white text-xs font-bold"
              aria-label={`${t('call_button').text} ${service.phone}`}
            >
              <PhoneCall className="w-4 h-4 text-[#E85D04]" />
              <span>
                {t('call_button').text} {service.phone}
              </span>
            </a>
            <p className="text-[10px] text-[#5C524B]">{t('call_note').text}</p>
          </div>
        ) : (
          <div className="p-2.5 rounded-xl bg-white border border-[#F3DFD1] text-[11px] font-semibold text-[#5C524B] flex items-center gap-2">
            <PhoneOff className="w-4 h-4 text-[#E85D04] shrink-0" />
            <span>{t('contact_pending').text}</span>
          </div>
        )}
      </div>

      {reportHref ? (
        <a
          className="inline-block text-[11px] font-bold text-[#E85D04]"
          href={reportHref}
          aria-label={reportLabel}
        >
          {reportLabel}
        </a>
      ) : (
        <p className="text-[11px] text-[#5C524B]">{reportLabel}</p>
      )}
    </article>
  )
}
