import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'
import { previewFromBody } from '../utils/infoCards.js'

export function InfoCardListItem({ card, detailBasePath }) {
  const { language, t } = useLanguage()
  const title = localize(card.title, language)
  const body = localize(card.body, language)
  const preview = previewFromBody(body.text)
  const isDraft = card.status === 'draft'
  const readMore = t('read_more').text

  return (
    <Link
      to={`${detailBasePath}/${card.id}`}
      className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#F3DFD1] shadow-2xs active:scale-[0.99] transition-transform"
      aria-label={`${title.text}. ${readMore}`}
      lang={language === 'am' ? 'am' : undefined}
    >
      <div className="flex-1 min-w-0 space-y-1">
        {isDraft ? (
          <span className="inline-flex text-[10px] font-bold text-[#9A3412] bg-[#FEF3C7] px-2 py-0.5 rounded-full">
            {t('draft_label').text}
          </span>
        ) : null}
        <span className="block font-bold text-sm text-[#1F1F1F]">{title.text}</span>
        {preview ? (
          <span className="block text-xs text-[#5C524B] leading-relaxed line-clamp-2">
            {preview}
          </span>
        ) : null}
        <span className="inline-block text-[11px] font-bold text-[#E85D04]">
          {readMore}
        </span>
      </div>
      <ChevronRight className="w-5 h-5 text-stone-400 shrink-0" aria-hidden="true" />
    </Link>
  )
}
