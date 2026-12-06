import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { BackLink } from '../components/BackLink.jsx'
import { EmpowerProgramsSection } from '../components/EmpowerProgramsSection.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useEmpowermentSkills } from '../hooks/useAppData.js'
import { findSkillCategory, findSkillSection } from '../utils/empowermentSkills.js'
import { localize } from '../utils/localize.js'
import './EmpowerPage.css'
import './PillarListPage.css'

/**
 * Detail page for a specific Vocational or Digital Skills category,
 * listing individual skills with a title and short description.
 */
export function EmpowerCategoryPage({ sectionId }) {
  const { categoryId } = useParams()
  const { language, t } = useLanguage()
  const { data: skillsData, loading, error } = useEmpowermentSkills()

  const section = useMemo(
    () => findSkillSection(skillsData, sectionId),
    [skillsData, sectionId],
  )
  const category = useMemo(
    () => findSkillCategory(skillsData, sectionId, categoryId),
    [skillsData, sectionId, categoryId],
  )

  const backTo = section?.route || `/empower/${sectionId}`
  const backLabelKey =
    sectionId === 'vocational'
      ? 'future_back_to_vocational'
      : 'future_back_to_digital'

  if (loading) {
    return (
      <div className="empower-page fade-in">
        <BackLink to={backTo} label={t(backLabelKey).text} />
        <p className="pillar-list-page__status">{t('loading').text}</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="empower-page fade-in">
        <BackLink to={backTo} label={t(backLabelKey).text} />
        <p className="pillar-list-page__status">{t('data_load_error').text}</p>
      </div>
    )
  }

  if (!category) {
    return <Navigate to={backTo} replace />
  }

  const title = localize(category.title, language)
  const description = localize(category.description, language)
  const skills = Array.isArray(category.skills) ? category.skills : []

  return (
    <div className="empower-page fade-in">
      <BackLink to={backTo} label={t(backLabelKey).text} />

      <header className="space-y-1.5 mb-4">
        <h1
          className="text-[22px] font-black text-[#1F1F1F]"
          lang={language === 'am' ? 'am' : undefined}
        >
          {title.text}
        </h1>
        {description.text ? (
          <p className="text-[13px] text-[#5C524B] leading-relaxed">
            {description.text}
          </p>
        ) : null}
      </header>

      <p className="empower-page__boundary" role="note">
        {t('future_not_enrollment').text}
      </p>

      <section
        className="empower-page__section"
        aria-labelledby="category-skills-heading"
      >
        <h2
          id="category-skills-heading"
          className="empower-page__section-title"
        >
          {t('future_skills_in_category').text}
        </h2>

        <ul className="empower-page__interests" role="list">
          {skills.map((skill) => {
            const skillTitle = localize(skill.title, language)
            const skillDesc = localize(skill.description, language)

            return (
              <li key={skill.id}>
                <article
                  className="empower-page__skill-card"
                  lang={language === 'am' ? 'am' : undefined}
                >
                  <h3 className="empower-page__skill-title">
                    {skillTitle.text}
                  </h3>
                  <p className="empower-page__skill-desc">{skillDesc.text}</p>
                </article>
              </li>
            )
          })}
        </ul>
      </section>

      <EmpowerProgramsSection categoryId={sectionId} />
    </div>
  )
}
