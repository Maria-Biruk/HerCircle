import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, MapPin } from 'lucide-react'
import { BackLink } from '../components/BackLink.jsx'
import { ServiceCard } from '../components/ServiceCard.jsx'
import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useServices } from '../hooks/useAppData.js'
import {
  filterServices,
  getAvailableCategories,
  getDirectoryServices,
  getRegionsForCategory,
} from '../utils/services.js'

const CATEGORY_LABEL_KEYS = {
  medical: 'need_medical',
  legal: 'need_legal',
  psychosocial: 'need_psychosocial',
  protection: 'need_protection',
}

const UNSURE = 'unsure'

/**
 * Guided Support Discovery — category, then region, then results.
 * Choices live in React state only (never localStorage/sessionStorage).
 */
export function ServicesPage({ config }) {
  const { language, t } = useLanguage()
  const { demoMode } = useDemoMode()
  const { data, loading, error, lastSynced } = useServices()
  const [category, setCategory] = useState(null)
  const [region, setRegion] = useState(null)

  useEffect(() => {
    setCategory(null)
    setRegion(null)
  }, [demoMode])

  const directory = useMemo(
    () => getDirectoryServices(data, { demoMode }),
    [data, demoMode],
  )
  const categories = useMemo(
    () => getAvailableCategories(directory),
    [directory],
  )
  const regions = useMemo(() => {
    if (!category) return []
    if (category === UNSURE) {
      const all = new Set()
      for (const cat of categories) {
        for (const r of getRegionsForCategory(directory, cat)) {
          all.add(r)
        }
      }
      return [...all]
    }
    return getRegionsForCategory(directory, category)
  }, [directory, category, categories])

  const results = useMemo(() => {
    if (!category || !region) return []
    if (category === UNSURE) {
      return directory.filter((service) => {
        if (region === 'national') return service.coverage === 'national'
        if (service.coverage === 'national') return true
        return service.region === region
      })
    }
    return filterServices(directory, category, region)
  }, [directory, category, region])

  const feedbackMailto =
    config?.report_incorrect_info?.enabled &&
    typeof config?.report_incorrect_info?.feedback_contact === 'string'
      ? config.report_incorrect_info.feedback_contact
      : null

  const step = !category ? 1 : !region ? 2 : 3

  function chooseCategory(next) {
    setCategory(next)
    setRegion(null)
  }

  function resetDiscovery() {
    setCategory(null)
    setRegion(null)
  }

  function regionLabel(key) {
    if (key === 'national') return t('national_services').text
    return key
  }

  const choiceClass = (selected) =>
    `w-full min-h-11 px-4 py-3 rounded-2xl text-left text-xs font-bold flex items-center justify-between gap-2 border transition-colors ${
      selected
        ? 'bg-[#FDECE0] border-[#E85D04] text-[#1F1F1F]'
        : 'bg-[#FDF7F2] border-[#F3DFD1] text-[#1F1F1F]'
    }`

  return (
    <div className="space-y-4">
      <BackLink to="/" label={t('back_home').text} />

      <header className="space-y-1">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
          {t('pillar_label_03').text}
        </span>
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#1F1F1F] text-[#E85D04] flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1
              className="text-xl font-black text-[#1F1F1F]"
              lang={language === 'am' ? 'am' : undefined}
            >
              {t('pillar_where').text}
            </h1>
            <p className="text-xs text-[#5C524B] leading-relaxed mt-1">
              {t('services_intro').text}
            </p>
          </div>
        </div>
      </header>

      <p className="text-[11px] text-[#5C524B]">{t('discovery_note').text}</p>

      {/* Progress: 3 discovery steps styled like prototype segments */}
      <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className={`h-1.5 rounded-full ${
              n <= step ? 'bg-[#E85D04]' : 'bg-[#F3DFD1]'
            }`}
          />
        ))}
      </div>

      {loading ? <p className="text-xs text-[#5C524B]">{t('loading').text}</p> : null}
      {error ? (
        <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
      ) : null}

      {!loading && !error && step === 1 ? (
        <section aria-labelledby="discovery-category-heading" className="space-y-3">
          <h2
            id="discovery-category-heading"
            className="text-base font-extrabold text-[#1F1F1F]"
          >
            {t('discovery_title').text}
          </h2>
          {categories.length === 0 ? (
            <p className="text-xs text-[#5C524B]">{t('no_services_yet').text}</p>
          ) : (
            <ul className="space-y-2 list-none p-0 m-0">
              {categories.map((key) => (
                <li key={key}>
                  <button
                    type="button"
                    className={choiceClass(false)}
                    onClick={() => chooseCategory(key)}
                  >
                    <span>{t(CATEGORY_LABEL_KEYS[key]).text}</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className={choiceClass(false)}
                  onClick={() => chooseCategory(UNSURE)}
                >
                  <span>{t('need_unsure').text}</span>
                </button>
              </li>
            </ul>
          )}
        </section>
      ) : null}

      {!loading && !error && step === 2 ? (
        <section aria-labelledby="discovery-region-heading" className="space-y-3">
          <button
            type="button"
            className="text-[11px] font-bold text-[#E85D04]"
            onClick={resetDiscovery}
          >
            {t('change_support_type').text}
          </button>
          <h2
            id="discovery-region-heading"
            className="text-base font-extrabold text-[#1F1F1F]"
          >
            {t('choose_region').text}
          </h2>
          <p className="text-xs text-[#5C524B]">
            {category === UNSURE
              ? t('need_unsure').text
              : t(CATEGORY_LABEL_KEYS[category]).text}
          </p>
          {regions.length === 0 ? (
            <p className="text-xs text-[#5C524B]">{t('no_services_yet').text}</p>
          ) : (
            <ul className="space-y-2 list-none p-0 m-0">
              {regions.map((key) => (
                <li key={key}>
                  <button
                    type="button"
                    className={choiceClass(region === key)}
                    onClick={() => setRegion(key)}
                  >
                    <span>{regionLabel(key)}</span>
                    {region === key ? (
                      <CheckCircle2 className="w-4 h-4 text-[#E85D04] shrink-0" />
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {!loading && !error && step === 3 ? (
        <section aria-labelledby="discovery-results-heading" className="space-y-3">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="text-[11px] font-bold text-[#E85D04]"
              onClick={() => setRegion(null)}
            >
              {t('change_region').text}
            </button>
            <button
              type="button"
              className="text-[11px] font-bold text-[#E85D04]"
              onClick={resetDiscovery}
            >
              {t('change_support_type').text}
            </button>
          </div>

          <h2
            id="discovery-results-heading"
            className="text-base font-extrabold text-[#1F1F1F]"
          >
            {t('results_title').text}
          </h2>
          <p className="text-xs text-[#5C524B]">
            {category === UNSURE
              ? t('need_unsure').text
              : t(CATEGORY_LABEL_KEYS[category]).text}{' '}
            · {regionLabel(region)}
          </p>

          {lastSynced ? (
            <p className="text-[10px] text-stone-500">
              {t('last_synced').text}: {lastSynced.toISOString().slice(0, 10)}
            </p>
          ) : null}

          {results.length === 0 ? (
            <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
              {t('no_matching_services').text}
            </p>
          ) : (
            <ul className="space-y-3 list-none p-0 m-0">
              {results.map((service) => (
                <li key={service.id}>
                  <ServiceCard
                    service={service}
                    feedbackMailto={feedbackMailto}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </div>
  )
}
