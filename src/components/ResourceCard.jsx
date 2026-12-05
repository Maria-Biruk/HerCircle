import { MapPin, PhoneCall, PhoneOff } from 'lucide-react'
import { canShowCallButton } from '../utils/canShowCallButton.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import { VerificationBadge } from './VerificationBadge.jsx'

function formatDate(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  return value
}

export function ResourceCard({ resource, categoryLabel }) {
  const { language, t } = useLanguage()
  const name = localize(resource.name, language)
  const description = localize(resource.description, language)
  const eligibility =
    typeof resource.eligibility === 'string' && resource.eligibility.trim() !== ''
      ? resource.eligibility
      : null
  const skills = Array.isArray(resource.skills_offered)
    ? resource.skills_offered.filter(Boolean)
    : []
  const showCall = canShowCallButton(resource)
  const website =
    typeof resource.website === 'string' && resource.website.trim() !== ''
      ? resource.website.trim()
      : null
  const docsDate = formatDate(resource.verification?.documents_checked_on)
  const contactDate = formatDate(resource.verification?.contact_confirmed_on)
  const sourceNote =
    typeof resource.verification?.source_note === 'string'
      ? resource.verification.source_note
      : null
  const sourceUrls = Array.isArray(resource.verification?.source_urls)
    ? resource.verification.source_urls.filter(Boolean)
    : []
  const isDemo = resource.status === 'demo'
  const showConcept = isDemo || resource.is_published === false
  const isVerified = resource.status === 'verified'
  const badgeStatus = isDemo ? 'demo' : isVerified ? 'verified' : 'pending'
  const verifiedDate = contactDate || docsDate

  const costLabel =
    resource.cost === null || resource.cost === undefined
      ? t('not_confirmed').text
      : String(resource.cost)

  const locationParts = []
  if (resource.coverage === 'national') {
    locationParts.push(t('national_services').text)
  } else {
    if (resource.city) locationParts.push(resource.city)
    if (resource.region) locationParts.push(resource.region)
  }

  return (
    <article
      className="bg-white rounded-2xl p-4 border border-[#F3DFD1] shadow-2xs space-y-2.5 min-w-0"
      lang={language === 'am' ? 'am' : undefined}
      aria-label={name.text}
    >
      {showConcept ? (
        <p
          className="text-[10px] font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-2.5 py-1.5"
          role="status"
        >
          {t('concept_demo_banner').text}
        </p>
      ) : null}

      <div className="flex items-center justify-between gap-2 min-w-0">
        {locationParts.length > 0 ? (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#9A3412] bg-[#FDECE0] px-2 py-0.5 rounded-md max-w-[60%] min-w-0">
            <MapPin className="w-3 h-3 text-[#E85D04] shrink-0" />
            <span className="truncate">{locationParts.join(', ')}</span>
          </span>
        ) : (
          <span />
        )}
        <VerificationBadge status={badgeStatus} />
      </div>

      {categoryLabel ? (
        <span className="inline-flex text-[10px] font-bold text-[#5C524B] bg-[#FDF7F2] px-2 py-0.5 rounded-full">
          {categoryLabel}
        </span>
      ) : null}

      <h3 className="font-bold text-sm text-[#1F1F1F] break-words">{name.text}</h3>

      {resource.provider ? (
        <p className="text-xs text-[#5C524B]">
          {t('future_provider').text}: {resource.provider}
        </p>
      ) : null}

      {description.text ? (
        <p className="text-xs text-[#5C524B] leading-relaxed break-words">
          {description.text}
        </p>
      ) : null}

      {skills.length > 0 ? (
        <div className="space-y-1">
          <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
            {t('future_skills_offered').text}
          </h4>
          <ul className="space-y-1 list-none p-0 m-0">
            {skills.map((skill) => (
              <li
                key={skill}
                className="text-xs text-[#1F1F1F] bg-[#FDF7F2] rounded-xl px-2.5 py-2"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <dl className="space-y-1.5 text-[11px] text-[#5C524B]">
        <div>
          <dt className="font-bold text-[#1F1F1F]">{t('future_eligibility').text}</dt>
          <dd>{eligibility || t('not_confirmed').text}</dd>
        </div>
        <div>
          <dt className="font-bold text-[#1F1F1F]">{t('cost_label').text}</dt>
          <dd>{costLabel}</dd>
        </div>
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

      <p className="text-[11px] text-[#5C524B] bg-[#FDF7F2] rounded-xl p-2.5">
        {t('future_not_enrollment').text}
      </p>

      <div className="p-3 rounded-2xl bg-[#FDECE0]/80 space-y-2">
        {showCall ? (
          <div className="space-y-1.5">
            <a
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-[#1F1F1F] text-white text-xs font-bold"
              href={`tel:${resource.phone}`}
            >
              <PhoneCall className="w-4 h-4 text-[#E85D04]" />
              <span>
                {t('call_button').text} {resource.phone}
              </span>
            </a>
            <p className="text-[10px] text-[#5C524B]">{t('call_note').text}</p>
          </div>
        ) : (
          <div className="p-2.5 rounded-xl bg-white border border-[#F3DFD1] text-[11px] font-semibold text-[#5C524B] flex items-center gap-2">
            <PhoneOff className="w-4 h-4 text-[#E85D04] shrink-0" />
            <span>{t('future_details_pending').text}</span>
          </div>
        )}

        {website ? (
          <a
            className="flex items-center justify-center min-h-11 px-3 rounded-xl bg-[#E85D04] text-white text-xs font-bold"
            href={website}
            target="_blank"
            rel="noreferrer"
          >
            {t('future_visit_program').text}
          </a>
        ) : null}
      </div>
    </article>
  )
}
