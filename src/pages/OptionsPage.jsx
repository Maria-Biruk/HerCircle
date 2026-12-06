import { Link } from 'react-router-dom'
import {
  Briefcase,
  ChevronRight,
  HeartHandshake,
  Home,
  Scale,
  Stethoscope,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useSupportPathways } from '../hooks/useAppData.js'
import { getPathways, localizePathway } from '../utils/supportPathways.js'

const ICONS = {
  stethoscope: Stethoscope,
  heart: HeartHandshake,
  scale: Scale,
  home: Home,
  briefcase: Briefcase,
}

/**
 * Understand Your Options — five support pathway cards.
 */
export function OptionsPage() {
  const { language, t } = useLanguage()
  const { data, loading, error } = useSupportPathways()
  const pathways = getPathways(data).map((p) => localizePathway(p, language))

  return (
    <div className="space-y-5 fade-in">
      <header className="space-y-1.5">
        <h1
          className="text-[22px] font-black text-[#1F1F1F]"
          lang={language === 'am' ? 'am' : undefined}
        >
          {t('pillar_options').text}
        </h1>
        <p className="text-[13px] text-[#5C524B] leading-relaxed">
          {t('options_intro').text}
        </p>
      </header>

      {loading ? (
        <div className="space-y-3">
          <div className="shimmer h-20 w-full" />
          <div className="shimmer h-20 w-full" />
          <div className="shimmer h-20 w-full" />
        </div>
      ) : null}
      {error ? (
        <p className="text-[13px] text-[#5C524B]">{t('data_load_error').text}</p>
      ) : null}

      {!loading && !error ? (
        <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0 list-none p-0 m-0">
          {pathways.map((pathway) => {
            const Icon = ICONS[pathway.icon] || HeartHandshake
            return (
              <li key={pathway.id}>
                <Link
                  to={`/options/${pathway.id}`}
                  className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-[#F3DFD1] shadow-sm active:scale-[0.98] transition-transform"
                  lang={language === 'am' ? 'am' : undefined}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="block font-bold text-sm text-[#1F1F1F]">
                      {pathway.title}
                    </span>
                    {pathway.tagline ? (
                      <span className="block text-[13px] text-[#5C524B] line-clamp-2 mt-0.5">
                        {pathway.tagline}
                      </span>
                    ) : null}
                  </div>
                  <ChevronRight className="w-4.5 h-4.5 text-stone-300 shrink-0" />
                </Link>
              </li>
            )
          })}
        </ul>
      ) : null}

      <p className="text-[12px] text-[#5C524B] leading-relaxed bg-white border border-[#F3DFD1] rounded-2xl p-3.5">
        {t('options_scope_note').text}
      </p>
    </div>
  )
}
