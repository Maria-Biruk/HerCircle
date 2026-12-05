import { useEffect, useMemo, useState } from 'react'
import { Briefcase, Check } from 'lucide-react'
import { BackLink } from '../components/BackLink.jsx'
import { InfoCardListItem } from '../components/InfoCardListItem.jsx'
import { ResourceCard } from '../components/ResourceCard.jsx'
import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useEmpowermentResources, useInfoCards } from '../hooks/useAppData.js'
import {
  filterResourcesByInterests,
  findCategoryById,
  getInterestCategories,
  getPublishedResources,
  getResourcesForDisplay,
} from '../utils/empowerment.js'
import { getPublishedCardsForPillar } from '../utils/infoCards.js'
import { localize } from '../utils/localize.js'

const PILLAR_ID = 'build_your_future'

/**
 * Build Your Future — interest picker + resource cards.
 * Interest selections stay in React state only.
 */
export function EmpowerPage() {
  const { language, t } = useLanguage()
  const { demoMode } = useDemoMode()
  const {
    data: empowermentData,
    loading: empowermentLoading,
    error: empowermentError,
    lastSynced,
  } = useEmpowermentResources()
  const {
    data: cardsData,
    loading: cardsLoading,
    error: cardsError,
  } = useInfoCards()

  const [selectedInterests, setSelectedInterests] = useState([])

  useEffect(() => {
    setSelectedInterests([])
  }, [demoMode])

  const categories = useMemo(
    () => getInterestCategories(empowermentData),
    [empowermentData],
  )
  const visibleResources = useMemo(
    () => getResourcesForDisplay(empowermentData, { demoMode }),
    [empowermentData, demoMode],
  )
  const publishedResources = useMemo(
    () => getPublishedResources(empowermentData),
    [empowermentData],
  )
  const matchedResources = useMemo(
    () => filterResourcesByInterests(visibleResources, selectedInterests),
    [visibleResources, selectedInterests],
  )
  const infoCards = useMemo(
    () => getPublishedCardsForPillar(cardsData, PILLAR_ID),
    [cardsData],
  )

  function toggleInterest(id) {
    setSelectedInterests((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  function categoryLabelFor(resource) {
    const category = findCategoryById(categories, resource.category)
    if (!category) return resource.category
    return localize(category.name, language).text
  }

  return (
    <div className="space-y-4">
      <BackLink to="/" label={t('back_home').text} />

      <header className="space-y-1">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
          {t('pillar_label_04').text}
        </span>
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1
              className="text-xl font-black text-[#1F1F1F]"
              lang={language === 'am' ? 'am' : undefined}
            >
              {t('pillar_future').text}
            </h1>
            <p className="text-xs text-[#5C524B] leading-relaxed mt-1">
              {t('future_intro').text}
            </p>
          </div>
        </div>
      </header>

      <p
        className="text-[11px] text-[#5C524B] bg-[#FDF7F2] border border-[#F3DFD1] rounded-2xl p-3"
        role="note"
      >
        {t('future_not_enrollment').text}
      </p>

      {infoCards.length > 0 ? (
        <section className="space-y-2.5" aria-labelledby="future-learn-heading">
          <h2
            id="future-learn-heading"
            className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]"
          >
            {t('future_learn_heading').text}
          </h2>
          {cardsLoading ? (
            <p className="text-xs text-[#5C524B]">{t('loading').text}</p>
          ) : null}
          {cardsError ? (
            <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
          ) : null}
          {!cardsLoading && !cardsError ? (
            <ul className="space-y-2.5 list-none p-0 m-0">
              {infoCards.map((card) => (
                <li key={card.id}>
                  <InfoCardListItem card={card} detailBasePath="/empower" />
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      <section className="space-y-2.5" aria-labelledby="future-interests-heading">
        <h2
          id="future-interests-heading"
          className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]"
        >
          {t('future_choose_interest').text}
        </h2>
        <p className="text-xs text-[#5C524B]">{t('future_interest_hint').text}</p>

        {empowermentLoading ? (
          <p className="text-xs text-[#5C524B]">{t('loading').text}</p>
        ) : null}
        {empowermentError ? (
          <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
        ) : null}

        {!empowermentLoading && !empowermentError && categories.length === 0 ? (
          <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
            {t('future_no_categories').text}
          </p>
        ) : null}

        {!empowermentLoading && !empowermentError && categories.length > 0 ? (
          <ul className="flex flex-wrap gap-2 list-none p-0 m-0" role="list">
            {categories.map((category) => {
              const selected = selectedInterests.includes(category.id)
              const name = localize(category.name, language)

              return (
                <li key={category.id}>
                  <button
                    type="button"
                    className={`min-h-11 px-3.5 py-2 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 ${
                      selected
                        ? 'bg-[#FDECE0] border-[#E85D04] text-[#1F1F1F]'
                        : 'bg-[#FDF7F2] border-[#F3DFD1] text-[#5C524B]'
                    }`}
                    aria-pressed={selected}
                    onClick={() => toggleInterest(category.id)}
                    lang={language === 'am' ? 'am' : undefined}
                  >
                    {selected ? (
                      <Check className="w-3.5 h-3.5 text-[#E85D04]" aria-hidden="true" />
                    ) : null}
                    <span>{name.text}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : null}
      </section>

      <section className="space-y-3" aria-labelledby="future-results-heading">
        <h2
          id="future-results-heading"
          className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]"
        >
          {t('future_results_title').text}
        </h2>

        {lastSynced ? (
          <p className="text-[10px] text-stone-500">
            {t('last_synced').text}: {lastSynced.toISOString().slice(0, 10)}
          </p>
        ) : null}

        {selectedInterests.length === 0 ? (
          <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
            {t('future_select_to_see').text}
          </p>
        ) : null}

        {selectedInterests.length > 0 && matchedResources.length === 0 ? (
          <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
            {!demoMode && publishedResources.length === 0
              ? t('future_no_published').text
              : t('future_no_matching').text}
          </p>
        ) : null}

        {matchedResources.length > 0 ? (
          <ul className="space-y-3 list-none p-0 m-0">
            {matchedResources.map((resource) => (
              <li key={resource.id}>
                <ResourceCard
                  resource={resource}
                  categoryLabel={categoryLabelFor(resource)}
                />
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  )
}
