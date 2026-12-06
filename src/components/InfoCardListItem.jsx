import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import { previewFromBody } from '../utils/infoCards.js'
import './InfoCardListItem.css'

export function InfoCardListItem({ card, detailBasePath }) {
  const { language, t } = useLanguage()
  const title = localize(card.title, language)
  const body = localize(card.body, language)
  const preview = previewFromBody(body.text)
  const readMore = t('read_more').text

  return (
    <Link
      to={`${detailBasePath}/${card.id}`}
      className="info-card-item"
      aria-label={`${title.text}. ${readMore}`}
      lang={language === 'am' ? 'am' : undefined}
    >
      <span className="info-card-item__title">{title.text}</span>
      {preview ? <span className="info-card-item__preview">{preview}</span> : null}
      <span className="info-card-item__cta">{readMore}</span>
    </Link>
  )
}
