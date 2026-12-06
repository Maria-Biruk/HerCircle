import { canShowCallButton } from '../utils/canShowCallButton.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import './ResourceCard.css'

function formatDate(value) {
  if (typeof value !== 'string' || value.trim() === '') return null
  return value
}

const CATEGORY_GRADIENTS = {
  vocational:
    'linear-gradient(135deg, #E85D04 0%, #F4845F 50%, #FDBA74 100%)',
  beauty_personal_care:
    'linear-gradient(135deg, #DB2777 0%, #F472B6 50%, #FBCFE8 100%)',
  handcrafts:
    'linear-gradient(135deg, #9333EA 0%, #C084FC 50%, #E9D5FF 100%)',
  construction_trades:
    'linear-gradient(135deg, #0369A1 0%, #38BDF8 50%, #BAE6FD 100%)',
  financial_literacy:
    'linear-gradient(135deg, #15803D 0%, #4ADE80 50%, #BBF7D0 100%)',
  digital_skills:
    'linear-gradient(135deg, #1D4ED8 0%, #60A5FA 50%, #BFDBFE 100%)',
}

const CATEGORY_ICONS = {
  vocational: '🔧',
  beauty_personal_care: '✨',
  handcrafts: '🎨',
  construction_trades: '🏗️',
  financial_literacy: '💰',
  digital_skills: '💻',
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
  const isDemo = resource.status === 'demo'
  const showConcept =
    isDemo || resource.is_published === false
  const isVerified = resource.status === 'verified'
  const image =
    typeof resource.image === 'string' && resource.image.trim() !== ''
      ? resource.image.trim()
      : null

  let statusLabel = t('future_details_pending').text
  let statusClass = 'resource-card__badge resource-card__badge--pending'
  if (isDemo) {
    statusLabel = t('status_demo').text
    statusClass = 'resource-card__badge resource-card__badge--demo'
  } else if (isVerified) {
    const verifiedDate = contactDate || docsDate
    statusLabel = verifiedDate
      ? `${t('status_verified').text} · ${verifiedDate}`
      : t('status_verified').text
    statusClass = 'resource-card__badge resource-card__badge--verified'
  }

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

  const gradient =
    CATEGORY_GRADIENTS[resource.category] || CATEGORY_GRADIENTS.vocational
  const icon = CATEGORY_ICONS[resource.category] || '📋'
  const isFree =
    typeof resource.cost === 'string' &&
    resource.cost.toLowerCase().startsWith('free')

  return (
    <article
      className="resource-card"
      lang={language === 'am' ? 'am' : undefined}
      aria-label={name.text}
    >
      {image ? (
        <div className="resource-card__image">
          <img src={image} alt="" loading="lazy" />
        </div>
      ) : (
        <div
          className="resource-card__hero"
          style={{ background: gradient }}
          aria-hidden="true"
        >
          <span className="resource-card__hero-icon">{icon}</span>
          {isFree ? (
            <span className="resource-card__hero-tag">Free</span>
          ) : null}
        </div>
      )}

      {showConcept ? (
        <p className="resource-card__concept" role="status">
          {t('concept_demo_banner').text}
        </p>
      ) : null}

      <div className="resource-card__top">
        <span className={statusClass}>{statusLabel}</span>
        {categoryLabel ? (
          <span className="resource-card__type">{categoryLabel}</span>
        ) : null}
      </div>

      <h3 className="resource-card__name">{name.text}</h3>

      {resource.provider ? (
        <p className="resource-card__provider">
          {t('future_provider').text}: {resource.provider}
        </p>
      ) : null}

      {locationParts.length > 0 ? (
        <p className="resource-card__location">{locationParts.join(', ')}</p>
      ) : null}

      {description.text ? (
        <p className="resource-card__description">{description.text}</p>
      ) : null}

      {skills.length > 0 ? (
        <div className="resource-card__skills">
          {skills.map((skill) => (
            <span key={skill} className="resource-card__skill-chip">
              {skill}
            </span>
          ))}
        </div>
      ) : null}

      <dl className="resource-card__meta">
        <div>
          <dt>{t('future_eligibility').text}</dt>
          <dd>{eligibility || t('not_confirmed').text}</dd>
        </div>
        <div>
          <dt>{t('cost_label').text}</dt>
          <dd>{costLabel}</dd>
        </div>
        <div>
          <dt>{t('documents_checked').text}</dt>
          <dd>{docsDate || t('not_confirmed').text}</dd>
        </div>
        <div>
          <dt>{t('contact_confirmed').text}</dt>
          <dd>{contactDate || t('not_confirmed').text}</dd>
        </div>
      </dl>

      <p className="resource-card__boundary">{t('future_not_enrollment').text}</p>

      {showCall ? (
        <div className="resource-card__actions">
          <a className="resource-card__call" href={`tel:${resource.phone}`}>
            {t('call_button').text} {resource.phone}
          </a>
          <p className="resource-card__call-note">{t('call_note').text}</p>
        </div>
      ) : null}

      {website ? (
        <a
          className="resource-card__website"
          href={website}
          target="_blank"
          rel="noreferrer"
        >
          {t('future_visit_program').text}
        </a>
      ) : null}

      {!showCall && !website ? (
        <p className="resource-card__pending">{t('future_details_pending').text}</p>
      ) : null}
    </article>
  )
}