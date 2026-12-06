import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { BackLink } from '../components/BackLink.jsx'
import { EmpowerProgramsSection } from '../components/EmpowerProgramsSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import {
  useEmpowermentResources,
  useEmpowermentSkills,
} from '../hooks/useAppData.js'
import { findCategoryById, getInterestCategories } from '../utils/empowerment.js'
import { findSkillSection, getSkillCategories } from '../utils/empowermentSkills.js'
import { localize } from '../utils/localize.js'
import './EmpowerPage.css'
import './PillarListPage.css'

/**
 * Subpage for each of the three main Build Your Future areas:
 * - vocational (6 clickable category cards + programs)
 * - financial_literacy (preserves existing Financial Literacy content and design)
 * - digital_skills (8 clickable category cards + programs)
 */
export function EmpowerSectionPage({ sectionId }) {
  const { language, t } = useLanguage()
  const {
    data: skillsData,
    loading: skillsLoading,
    error: skillsError,
  } = useEmpowermentSkills()
  const {
    data: empowermentData,
    loading: resourcesLoading,
    error: resourcesError,
  } = useEmpowermentResources()

  const section = useMemo(
    () => findSkillSection(skillsData, sectionId),
    [skillsData, sectionId],
  )
  const categories = useMemo(
    () => getSkillCategories(skillsData, sectionId),
    [skillsData, sectionId],
  )

  // Preserve the exact existing Financial Literacy record from empowerment_resources.json
  const financialCategory = useMemo(() => {
    const resourceCategories = getInterestCategories(empowermentData)
    return findCategoryById(resourceCategories, 'financial_literacy')
  }, [empowermentData])

  if (sectionId === 'financial_literacy') {
    const finTitle = financialCategory
      ? localize(financialCategory.name, language).text
      : t('future_category_financial').text
    const finDescription = financialCategory
      ? localize(financialCategory.description, language).text
      : section
        ? localize(section.description, language).text
        : ''

    return (
      <div className="empower-page fade-in">
        <BackLink to="/empower" label={t('back_to_future').text} />

        <header className="space-y-1.5 mb-4">
          <h1
            className="text-[22px] font-black text-[#1F1F1F]"
            lang={language === 'am' ? 'am' : undefined}
          >
            {finTitle}
          </h1>
          {finDescription ? (
            <p className="text-[13px] text-[#5C524B] leading-relaxed">
              {finDescription}
            </p>
          ) : null}
        </header>

        <p className="empower-page__boundary" role="note">
          {t('future_not_enrollment').text}
        </p>

        {resourcesLoading ? (
          <p className="pillar-list-page__status">{t('loading').text}</p>
        ) : null}
        {resourcesError ? (
          <p className="pillar-list-page__status">{t('data_load_error').text}</p>
        ) : null}

        {!resourcesLoading && !resourcesError && financialCategory ? (
          <section className="empower-page__section">
            <div
              className="empower-page__interest empower-page__interest--selected"
              lang={language === 'am' ? 'am' : undefined}
            >
              <span className="empower-page__interest-copy">
                <span className="empower-page__interest-name">{finTitle}</span>
                {finDescription ? (
                  <span className="empower-page__interest-desc">
                    {finDescription}
                  </span>
                ) : null}
              </span>
            </div>
          </section>
        ) : null}

        <EmpowerProgramsSection categoryId="financial_literacy" />
      </div>
    )
  }

  const title = section ? localize(section.title, language).text : ''
  const description = section ? localize(section.description, language).text : ''
  const baseRoute = section?.route || `/empower/${sectionId}`

  return (
    <div className="empower-page fade-in">
      <BackLink to="/empower" label={t('back_to_future').text} />

      <header className="space-y-1.5 mb-4">
        <h1
          className="text-[22px] font-black text-[#1F1F1F]"
          lang={language === 'am' ? 'am' : undefined}
        >
          {title}
        </h1>
        {description ? (
          <p className="text-[13px] text-[#5C524B] leading-relaxed">
            {description}
          </p>
        ) : null}
      </header>

      <p className="empower-page__boundary" role="note">
        {t('future_not_enrollment').text}
      </p>

      <section
        className="empower-page__section"
        aria-labelledby="section-categories-heading"
      >
        <h2
          id="section-categories-heading"
          className="empower-page__section-title"
        >
          {t('future_explore_categories').text}
        </h2>

        {skillsLoading ? (
          <p className="pillar-list-page__status">{t('loading').text}</p>
        ) : null}
        {skillsError ? (
          <p className="pillar-list-page__status">{t('data_load_error').text}</p>
        ) : null}

        {!skillsLoading && !skillsError && categories.length === 0 ? (
          <p className="pillar-list-page__status">{t('future_no_categories').text}</p>
        ) : null}

        {!skillsLoading && !skillsError && categories.length > 0 ? (
          <ul className="empower-page__interests" role="list">
            {categories.map((category) => {
              const catTitle = localize(category.title, language)
              const catDesc = localize(category.description, language)

              return (
                <li key={category.id}>
                  <Link
                    to={`${baseRoute}/${category.id}`}
                    className="empower-page__interest empower-page__interest--link"
                    lang={language === 'am' ? 'am' : undefined}
                  >
                    <span className="empower-page__interest-copy">
                      <span className="empower-page__interest-name">
                        {catTitle.text}
                      </span>
                      {catDesc.text ? (
                        <span className="empower-page__interest-desc">
                          {catDesc.text}
                        </span>
                      ) : null}
                    </span>
                    <ChevronRight
                      className="w-5 h-5 empower-page__interest-chevron"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        ) : null}
      </section>

      <EmpowerProgramsSection categoryId={sectionId} />
    </div>
  )
}
