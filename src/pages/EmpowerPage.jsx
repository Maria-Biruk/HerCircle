import { useEffect, useMemo, useState } from 'react'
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
import './EmpowerPage.css'
import './PillarListPage.css'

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
    <div className="empower-page fade-in">
      <BackLink to="/" label={t('back_home').text} />

      <header className="space-y-1.5 mb-4">
        <h1
          className="text-[22px] font-black text-[#1F1F1F]"
          lang={language === 'am' ? 'am' : undefined}
        >
          {t('pillar_future').text}
        </h1>
        <p className="text-[13px] text-[#5C524B] leading-relaxed">
          {t('future_intro').text}
        </p>
      </header>

      <p className="empower-page__boundary" role="note">
        {t('future_not_enrollment').text}
      </p>

      {infoCards.length > 0 ? (
        <section
          className="empower-page__section"
          aria-labelledby="future-learn-heading"
        >
          <h2 id="future-learn-heading" className="empower-page__section-title">
            {t('future_learn_heading').text}
          </h2>
          {cardsLoading ? (
            <p className="pillar-list-page__status">{t('loading').text}</p>
          ) : null}
          {cardsError ? (
            <p className="pillar-list-page__status">{t('data_load_error').text}</p>
          ) : null}
          {!cardsLoading && !cardsError ? (
            <ul className="pillar-list-page__list">
              {infoCards.map((card) => (
                <li key={card.id}>
                  <InfoCardListItem card={card} detailBasePath="/empower" />
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      <section
        className="empower-page__section"
        aria-labelledby="future-interests-heading"
      >
        <h2 id="future-interests-heading" className="empower-page__section-title">
          {t('future_choose_interest').text}
        </h2>
        <p className="empower-page__hint">{t('future_interest_hint').text}</p>

        {empowermentLoading ? (
          <p className="pillar-list-page__status">{t('loading').text}</p>
        ) : null}
        {empowermentError ? (
          <p className="pillar-list-page__status">{t('data_load_error').text}</p>
        ) : null}

        {!empowermentLoading && !empowermentError && categories.length === 0 ? (
          <p className="pillar-list-page__status">{t('future_no_categories').text}</p>
        ) : null}

        {!empowermentLoading && !empowermentError && categories.length > 0 ? (
          <ul className="empower-page__interests" role="list">
            {categories.map((category) => {
              const selected = selectedInterests.includes(category.id)
              const name = localize(category.name, language)
              const description = localize(category.description, language)

              return (
                <li key={category.id}>
                  <button
                    type="button"
                    className={
                      selected
                        ? 'empower-page__interest empower-page__interest--selected'
                        : 'empower-page__interest'
                    }
                    aria-pressed={selected}
                    onClick={() => toggleInterest(category.id)}
                    lang={language === 'am' ? 'am' : undefined}
                  >
                    <span className="empower-page__interest-copy">
                      <span className="empower-page__interest-name">
                        {name.text}
                      </span>
                      {description.text ? (
                        <span className="empower-page__interest-desc">
                          {description.text}
                        </span>
                      ) : null}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : null}
      </section>

      <section
        className="empower-page__section"
        aria-labelledby="future-results-heading"
      >
        <h2 id="future-results-heading" className="empower-page__section-title">
          {t('future_results_title').text}
        </h2>

        {lastSynced ? (
          <p className="empower-page__synced">
            {t('last_synced').text}: {lastSynced.toISOString().slice(0, 10)}
          </p>
        ) : null}

        {!demoMode && publishedResources.length === 0 ? (
          <p className="pillar-list-page__status">
            {t('future_no_published').text}
          </p>
        ) : null}

        {selectedInterests.length === 0 &&
        (demoMode || publishedResources.length > 0) ? (
          <p className="pillar-list-page__status">
            {t('future_select_to_see').text}
          </p>
        ) : null}

        {selectedInterests.length > 0 && matchedResources.length === 0 ? (
          <p className="pillar-list-page__status">
            {!demoMode && publishedResources.length === 0
              ? t('future_no_published').text
              : t('future_no_matching').text}
          </p>
        ) : null}

        {matchedResources.length > 0 ? (
          <ul className="empower-page__results">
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
