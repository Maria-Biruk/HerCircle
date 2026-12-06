import { useMemo, useState } from 'react'
import { RightsTopicCard } from '../components/RightsTopicCard.jsx'
import { useOfflineMarks } from '../context/OfflineMarksContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useInfoCards } from '../hooks/useAppData.js'
import { getPublishedCardsForPillar } from '../utils/infoCards.js'

const PILLAR_ID = 'know_your_rights'

const FILTER_CHIPS = [
  { id: 'ALL', labelKey: 'rights_filter_all' },
  { id: 'Foundations', labelKey: 'rights_cat_foundations' },
  { id: 'Urgent Health', labelKey: 'rights_cat_urgent' },
  { id: 'Types of GBV', labelKey: 'rights_cat_types' },
  { id: 'Legal Protections', labelKey: 'rights_cat_legal' },
]

/**
 * Know Your Rights — filterable topic cards (Read & Listen).
 * Filter choice lives in React state only (never localStorage).
 */
export function RightsPage() {
  const { language, t } = useLanguage()
  const { data, loading, error } = useInfoCards()
  const { isSaved, toggleSave } = useOfflineMarks()
  const [categoryFilter, setCategoryFilter] = useState('ALL')

  const cards = useMemo(
    () => getPublishedCardsForPillar(data, PILLAR_ID),
    [data],
  )

  const filtered = useMemo(() => {
    if (categoryFilter === 'ALL') return cards
    return cards.filter((card) => card.category === categoryFilter)
  }, [cards, categoryFilter])

  return (
    <div className="space-y-4 fade-in">
      <header className="space-y-1.5">
        <h1
          className="text-[22px] font-black text-[#1F1F1F]"
          lang={language === 'am' ? 'am' : undefined}
        >
          {t('pillar_rights').text}
        </h1>
      </header>

      <div className="-mx-4 px-4 lg:mx-0 lg:px-0 flex items-center gap-2 overflow-x-auto lg:flex-wrap lg:overflow-visible no-scrollbar pb-1">
        {FILTER_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setCategoryFilter(chip.id)}
            className={`chip-press min-h-11 px-3.5 py-2 rounded-full text-xs font-bold shrink-0 whitespace-nowrap ${
              categoryFilter === chip.id
                ? 'bg-[#E85D04] text-white shadow-sm'
                : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
            }`}
          >
            {t(chip.labelKey).text}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="shimmer h-24 w-full" />
          <div className="shimmer h-24 w-full" />
          <div className="shimmer h-24 w-full" />
        </div>
      ) : null}
      {error ? (
        <p className="text-[13px] text-[#5C524B]">{t('data_load_error').text}</p>
      ) : null}

      {!loading && !error && filtered.length === 0 ? (
        <p className="text-[13px] text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
          {t('no_cards_yet').text}
        </p>
      ) : null}

      {!loading && !error && filtered.length > 0 ? (
        <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0 list-none p-0 m-0">
          {filtered.map((card) => (
            <li key={card.id}>
              <RightsTopicCard
                card={card}
                saved={isSaved(card.id)}
                onToggleSave={toggleSave}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
