import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.jsx'
import './PlaceholderPage.css'

export function PlaceholderPage({ titleKey }) {
  const { t } = useLanguage()
  const title = t(titleKey).text
  const message = t('placeholder_coming_soon').text
  const back = t('back_home').text

  return (
    <section className="placeholder-page" aria-labelledby="placeholder-title">
      <h1 id="placeholder-title">{title}</h1>
      <p>{message}</p>
      <Link to="/" className="placeholder-page__back">
        {back}
      </Link>
    </section>
  )
}
