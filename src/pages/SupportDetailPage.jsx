import { Link, Navigate, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  HeartHandshake,
  Home,
  MapPin,
  Scale,
  Stethoscope,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSupportPathways } from '../hooks/useAppData.js'
import { getPathwayById, localizePathway } from '../utils/supportPathways.js'

const ICONS = {
  stethoscope: Stethoscope,
  heart: HeartHandshake,
  scale: Scale,
  home: Home,
  briefcase: Briefcase,
}

/**
 * Support pathway detail — What it means / May help with / What to expect.
 */
export function SupportDetailPage() {
  const { pathwayId } = useParams()
  const { language, t } = useLanguage()
  const { data, loading, error } = useSupportPathways()

  if (loading) {
    return <p className="text-xs text-[#5C524B]">{t('loading').text}</p>
  }
  if (error) {
    return <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
  }

  const raw = getPathwayById(data, pathwayId)
  if (!raw) {
    return <Navigate to="/options" replace />
  }

  const pathway = localizePathway(raw, language)
  const Icon = ICONS[pathway.icon] || HeartHandshake
  const findHref = pathway.directoryPath
    ? pathway.directoryPath
    : pathway.directoryCategory
      ? `/services?category=${encodeURIComponent(pathway.directoryCategory)}`
      : '/services'

  return (
    <div className="space-y-4 lg:max-w-3xl">
      <Link
        to="/options"
        className="inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F]"
      >
        <ArrowLeft className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
        <span>{t('back_to_options').text}</span>
      </Link>

      <div className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
            <Icon className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1
            className="text-lg font-black text-[#1F1F1F] leading-snug"
            lang={language === 'am' ? 'am' : undefined}
          >
            {pathway.title}
          </h1>
        </div>

        {pathway.status === 'draft' ? (
          <p
            className="text-[10px] font-bold uppercase tracking-wide text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2"
            role="status"
          >
            {t('draft_label').text}
          </p>
        ) : null}

        {pathway.pepCallout ? (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs leading-relaxed space-y-1">
            <div className="font-extrabold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>{t('pep_callout_title').text}</span>
            </div>
            <p>{pathway.pepCallout}</p>
          </div>
        ) : null}

        <div className="p-3.5 rounded-2xl bg-[#FDF7F2] space-y-1">
          <div className="text-xs font-extrabold text-[#1F1F1F]">
            {t('what_service_means').text}
          </div>
          <p className="text-xs text-[#5C524B] leading-relaxed">
            {pathway.whatItMeans}
          </p>
        </div>

        {pathway.whatTheyHelpWith.length > 0 ? (
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-[#1F1F1F]">
              {t('what_provider_helps').text}
            </div>
            <ul className="space-y-1.5 list-none p-0 m-0">
              {pathway.whatTheyHelpWith.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#1F1F1F]"
                >
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[#E85D04] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
          <div className="text-xs font-extrabold text-[#1F1F1F]">
            {t('what_to_expect').text}
          </div>
          <p className="text-xs text-[#5C524B] leading-relaxed">
            {pathway.whatToExpect}
          </p>
          {pathway.whoProvides ? (
            <p className="text-[11px] font-bold text-[#1F1F1F] pt-1">
              {t('providers_label').text}: {pathway.whoProvides}
            </p>
          ) : null}
        </div>

        <Link
          to={findHref}
          className="flex items-center justify-center gap-2 w-full min-h-12 py-3.5 rounded-2xl bg-[#E85D04] text-[#1F1F1F] font-bold text-xs"
        >
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span>
            {pathway.directoryPath
              ? t('explore_future_programs').text
              : t('find_providers').text}
          </span>
        </Link>
      </div>
    </div>
  )
}
