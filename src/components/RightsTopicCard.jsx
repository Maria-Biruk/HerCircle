import { Link } from 'react-router-dom'
import { ArrowRight, Check, Download, Volume2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import { previewFromBody } from '../utils/infoCards.js'

/**
 * Know Your Rights list card (category, audio, Read & Listen).
 */
export function RightsTopicCard({
  card,
  detailBasePath = '/rights',
  saved = false,
  onToggleSave,
}) {
  const { language, t } = useLanguage()
  const title = localize(card.title, language)
  const short = card.short_desc
    ? localize(card.short_desc, language)
    : { text: previewFromBody(localize(card.body, language).text) }
  const isDraft = card.status === 'draft'
  const category =
    typeof card.category === 'string' && card.category.trim()
      ? card.category
      : t('rights_cat_foundations').text
  const duration =
    typeof card.audio_duration === 'string' && card.audio_duration.trim()
      ? card.audio_duration
      : null

  return (
    <article
      className="bg-white rounded-2xl p-4 border border-[#F3DFD1] shadow-2xs space-y-3 min-w-0"
      lang={language === 'am' ? 'am' : undefined}
    >
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FDECE0] text-[#9A3412] truncate max-w-[65%]">
          {category}
        </span>
        {duration ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5C524B] shrink-0">
            <Volume2 className="w-3.5 h-3.5 text-[#E85D04]" aria-hidden="true" />
            <span>{duration}</span>
          </span>
        ) : null}
      </div>

      {isDraft ? (
        <p className="text-[10px] font-bold uppercase tracking-wide text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
          {t('draft_label').text}
        </p>
      ) : null}

      <div className="space-y-1">
        <h3 className="font-bold text-base text-[#1F1F1F] leading-snug break-words">
          {title.text}
        </h3>
        {short.text ? (
          <p className="text-xs text-[#5C524B] leading-relaxed line-clamp-3 break-words">
            {short.text}
          </p>
        ) : null}
      </div>

      <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
        <Link
          to={`${detailBasePath}/${card.id}`}
          className="flex-1 min-h-11 py-2.5 px-3 rounded-xl bg-[#FDF7F2] text-[#E85D04] font-bold text-xs flex items-center justify-center gap-1.5 active:scale-[0.99]"
        >
          <span>{t('read_and_listen').text}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => onToggleSave?.(card.id)}
          aria-label={saved ? t('saved_offline').text : t('save_offline').text}
          aria-pressed={saved}
          className={`min-h-11 min-w-11 p-2.5 rounded-xl border transition-colors ${
            saved
              ? 'bg-[#E6F4EF] border-[#1F7A5A]/30 text-[#1F7A5A]'
              : 'bg-white border-[#F3DFD1] text-[#5C524B]'
          }`}
        >
          {saved ? (
            <Check className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Download className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  )
}
