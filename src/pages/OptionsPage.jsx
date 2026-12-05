import { HeartHandshake } from 'lucide-react'
import { BackLink } from '../components/BackLink.jsx'
import { InfoCardListItem } from '../components/InfoCardListItem.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useInfoCards } from '../hooks/useAppData.js'
import { getPublishedCardsForPillar } from '../utils/infoCards.js'

const PILLAR_ID = 'understand_your_options'

export function OptionsPage() {
  const { language, t } = useLanguage()
  const { data, loading, error } = useInfoCards()

  const cards = getPublishedCardsForPillar(data, PILLAR_ID)

  return (
    <div className="space-y-4">
      <BackLink to="/" label={t('back_home').text} />

      <header className="space-y-1">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
          {t('pillar_label_02').text}
        </span>
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1
              className="text-xl font-black text-[#1F1F1F]"
              lang={language === 'am' ? 'am' : undefined}
            >
              {t('pillar_options').text}
            </h1>
            <p className="text-xs text-[#5C524B] leading-relaxed mt-1">
              {t('options_intro').text}
            </p>
          </div>
        </div>
      </header>

      {loading ? <p className="text-xs text-[#5C524B]">{t('loading').text}</p> : null}
      {error ? (
        <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
      ) : null}

      {!loading && !error && cards.length === 0 ? (
        <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
          {t('no_cards_yet').text}
        </p>
      ) : null}

      {!loading && !error && cards.length > 0 ? (
        <ul className="space-y-2.5 list-none p-0 m-0">
          {cards.map((card) => (
            <li key={card.id}>
              <InfoCardListItem card={card} detailBasePath="/options" />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
