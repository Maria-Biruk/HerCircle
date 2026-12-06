import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { BackLink } from '../components/BackLink.jsx'
import { InfoCardListItem } from '../components/InfoCardListItem.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useEmpowermentSkills, useInfoCards } from '../hooks/useAppData.js'
import { getSkillSections } from '../utils/empowermentSkills.js'
import { getPublishedCardsForPillar } from '../utils/infoCards.js'
import { localize } from '../utils/localize.js'
import './EmpowerPage.css'
import './PillarListPage.css'

const PILLAR_ID = 'build_your_future'

/**
 * Build Your Future — Main Skills & Financial Independence hub.
 * Displays the three main areas as clickable cards (no dropdowns or accordions).
 */
export function EmpowerPage() {
  const { language, t } = useLanguage()
  const {
    data: skillsData,
    loading: skillsLoading,
    error: skillsError,
  } = useEmpowermentSkills()
  const {
    data: cardsData,
    loading: cardsLoading,
    error: cardsError,
  } = useInfoCards()

  const sections = useMemo(() => getSkillSections(skillsData), [skillsData])
  const infoCards = useMemo(
    () => getPublishedCardsForPillar(cardsData, PILLAR_ID),
    [cardsData],
  )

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

        {skillsLoading ? (
          <p className="pillar-list-page__status">{t('loading').text}</p>
        ) : null}
        {skillsError ? (
          <p className="pillar-list-page__status">{t('data_load_error').text}</p>
        ) : null}

        {!skillsLoading && !skillsError && sections.length === 0 ? (
          <p className="pillar-list-page__status">{t('future_no_categories').text}</p>
        ) : null}

        {!skillsLoading && !skillsError && sections.length > 0 ? (
          <ul className="empower-page__interests" role="list">
            {sections.map((section) => {
              const title = localize(section.title, language)
              const description = localize(section.description, language)

              return (
                <li key={section.id}>
                  <Link
                    to={section.route}
                    className="empower-page__interest empower-page__interest--link"
                    lang={language === 'am' ? 'am' : undefined}
                  >
                    <span className="empower-page__interest-copy">
                      <span className="empower-page__interest-name">
                        {title.text}
                      </span>
                      {description.text ? (
                        <span className="empower-page__interest-desc">
                          {description.text}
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
    </div>
  )
}
