import { useMemo } from 'react'
import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useEmpowermentResources } from '../hooks/useAppData.js'
import {
  filterResourcesByInterests,
  findCategoryById,
  getInterestCategories,
  getPublishedResources,
  getResourcesForDisplay,
} from '../utils/empowerment.js'
import { localize } from '../utils/localize.js'
import { ResourceCard } from './ResourceCard.jsx'

/**
 * Displays verified/published programs (or demo placeholders in Demo Mode)
 * for a given Build Your Future category (`vocational`, `financial_literacy`, `digital_skills`).
 */
export function EmpowerProgramsSection({ categoryId }) {
  const { language, t } = useLanguage()
  const { demoMode } = useDemoMode()
  const {
    data: empowermentData,
    loading,
    error,
    lastSynced,
  } = useEmpowermentResources()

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
    () => filterResourcesByInterests(visibleResources, [categoryId]),
    [visibleResources, categoryId],
  )

  function categoryLabelFor(resource) {
    const category = findCategoryById(categories, resource.category)
    if (!category) return resource.category
    return localize(category.name, language).text
  }

  return (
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

      {loading ? (
        <p className="pillar-list-page__status">{t('loading').text}</p>
      ) : null}
      {error ? (
        <p className="pillar-list-page__status">{t('data_load_error').text}</p>
      ) : null}

      {!loading && !error && !demoMode && publishedResources.length === 0 ? (
        <p className="pillar-list-page__status">{t('future_no_published').text}</p>
      ) : null}

      {!loading &&
      !error &&
      (demoMode || publishedResources.length > 0) &&
      matchedResources.length === 0 ? (
        <p className="pillar-list-page__status">{t('future_no_matching').text}</p>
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
  )
}
