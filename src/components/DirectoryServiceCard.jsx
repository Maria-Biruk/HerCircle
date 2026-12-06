import { ArrowRight, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import {
  REGION_LABEL_KEYS,
  getSuppliedContacts,
  isShelterLike,
  serviceRegionId,
} from '../utils/services.js'
import { VerificationBadge } from './VerificationBadge.jsx'

function formatDate(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  return value
}

/**
 * Compact directory list card (Find Where to Go).
 */
export function DirectoryServiceCard({ service, onDetails }) {
  const { language, t } = useLanguage()
  const name = localize(service.name, language)
  const description = localize(service.description, language)
  const shelter = isShelterLike(service)
  const regionId = serviceRegionId(service)
  const regionKey = REGION_LABEL_KEYS[regionId]
  const regionLabel = regionKey ? t(regionKey).text : regionId
  const contactDate = formatDate(service.verification?.contact_confirmed_on)
  const docsDate = formatDate(service.verification?.documents_checked_on)
  const verifiedDate = contactDate || docsDate
  const isDemo = service.status === 'demo'
  const isVerified = service.status === 'verified'
  const badgeStatus = isDemo ? 'demo' : isVerified ? 'verified' : 'pending'
  const suppliedContacts = getSuppliedContacts(service)

  return (
    <article
      className="bg-white rounded-2xl p-4 border border-[#F3DFD1] shadow-2xs space-y-2.5 min-w-0"
      lang={language === 'am' ? 'am' : undefined}
    >
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#9A3412] bg-[#FDECE0] px-2 py-0.5 rounded-md max-w-[55%] min-w-0">
          <MapPin className="w-3 h-3 text-[#E85D04] shrink-0" aria-hidden="true" />
          <span className="truncate">{regionLabel}</span>
        </span>
        <VerificationBadge status={badgeStatus} />
      </div>

      <h3 className="font-bold text-sm text-[#1F1F1F] break-words">{name.text}</h3>

      {shelter ? (
        <p className="text-[11px] text-[#5C524B]">
          {t('shelter_address_withheld').text}
        </p>
      ) : null}

      {description.text ? (
        <p className="text-xs text-[#5C524B] leading-relaxed line-clamp-3 break-words">
          {description.text}
        </p>
      ) : null}

      {suppliedContacts.length > 0 ? (
        <ul className="space-y-0.5 list-none p-0 m-0">
          {suppliedContacts.map((row) => (
            <li
              key={`${row.kind}-${row.label}-${row.value}`}
              className="text-[11px] text-[#1F1F1F] break-words"
            >
              <strong>{row.label}: </strong>
              <span>{row.value}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
        <span className="text-[10px] text-stone-500">
          {verifiedDate
            ? `${t('status_verified').text}: ${verifiedDate}`
            : t('status_unverified').text}
        </span>
        <button
          type="button"
          onClick={() => onDetails?.(service)}
          className="inline-flex items-center gap-1 min-h-11 px-3 rounded-xl bg-[#E85D04] text-[#1F1F1F] text-xs font-bold active:scale-95"
        >
          <span>{t('details').text}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
