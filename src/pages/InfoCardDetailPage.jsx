import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Download } from 'lucide-react'
import { AudioPlayer } from '../components/AudioPlayer.jsx'
import { useOfflineMarks } from '../context/OfflineMarksContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import {
  useAppConfig,
  useAudioCatalog,
  useInfoCards,
} from '../hooks/useAppData.js'
import { findClipForCard } from '../utils/audioClips.js'
import { getCardById, localizeKeyPoints } from '../utils/infoCards.js'
import { localize } from '../utils/localize.js'

const CATEGORY_LABEL_KEYS = {
  medical: 'need_medical',
  legal: 'need_legal',
  psychosocial: 'need_psychosocial',
  protection: 'need_protection',
}

/**
 * Reusable info-card detail view. Renders card text exactly as stored.
 */
export function InfoCardDetailPage({
  backTo,
  backLabelKey = 'back',
  requirePublished = true,
}) {
  const { cardId } = useParams()
  const { language, t } = useLanguage()
  const { isSaved, toggleSave } = useOfflineMarks()
  const { data: config } = useAppConfig()
  const { data: cardsData, loading: cardsLoading, error: cardsError } =
    useInfoCards()
  const { data: audioData, loading: audioLoading } = useAudioCatalog()

  if (cardsLoading || audioLoading) {
    return <p className="text-xs text-[#5C524B]">{t('loading').text}</p>
  }

  if (cardsError) {
    return <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
  }

  const card = getCardById(cardsData, cardId)
  if (!card || (requirePublished && card.publish !== true)) {
    return <Navigate to={backTo} replace />
  }

  const title = localize(card.title, language)
  const body = localize(card.body, language)
  const clip = findClipForCard(audioData, card.id, language)
  const categories = Array.isArray(card.links_to_categories)
    ? card.links_to_categories
    : []
  const keyPoints = localizeKeyPoints(card.key_points, language)
  const isDraft = card.status === 'draft'
  const backLabel = t(backLabelKey).text
  const reportLabel = t('report_incorrect').text
  const saved = isSaved(card.id)
  const topicCategory =
    typeof card.category === 'string' && card.category.trim()
      ? card.category
      : null
  const durationLabel =
    typeof card.audio_duration === 'string' ? card.audio_duration : null
  const reportInfo = config?.report_incorrect_info
  const feedbackMailto =
    reportInfo?.enabled &&
    typeof reportInfo.channel === 'string' &&
    reportInfo.channel.trim() !== '' &&
    typeof reportInfo.feedback_contact === 'string'
      ? reportInfo.feedback_contact
      : null
  const reportHref = feedbackMailto
    ? `mailto:${feedbackMailto}?subject=${encodeURIComponent(
        `Incorrect information: ${card.id}`,
      )}`
    : null

  const pathwayMap = {
    medical: 'medical',
    legal: 'legal',
    psychosocial: 'psychosocial',
    protection: 'shelter',
  }
  const relatedPathway = pathwayMap[categories[0]]
  const relatedHref = relatedPathway
    ? `/options/${relatedPathway}`
    : categories.length > 0
      ? '/options'
      : null

  return (
    <article className="space-y-4 lg:max-w-3xl" lang={language === 'am' ? 'am' : undefined}>
      <div className="flex items-center justify-between gap-2">
        <Link
          to={backTo}
          className="inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F] active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <button
          type="button"
          onClick={() => toggleSave(card.id)}
          aria-pressed={saved}
          className={`inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-xl text-xs font-bold border ${
            saved
              ? 'bg-[#E6F4EF] border-[#1F7A5A]/30 text-[#1F7A5A]'
              : 'bg-white border-[#F3DFD1] text-[#1F1F1F]'
          }`}
        >
          {saved ? (
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Download className="w-3.5 h-3.5 text-[#E85D04]" aria-hidden="true" />
          )}
          <span>{saved ? t('saved_offline').text : t('save_offline').text}</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-4">
        {topicCategory ? (
          <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FDECE0] text-[#9A3412]">
            {topicCategory}
          </span>
        ) : null}

        {isDraft ? (
          <p
            className="text-[10px] font-bold uppercase tracking-wide text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2"
            role="status"
          >
            {t('draft_label').text}
          </p>
        ) : null}

        <h1 className="text-xl font-black text-[#1F1F1F] leading-snug break-words">
          {title.text}
        </h1>

        {body.text ? (
          <p className="text-xs sm:text-sm text-[#5C524B] leading-relaxed break-words">
            {body.text}
          </p>
        ) : null}

        <AudioPlayer clip={clip} durationLabel={durationLabel} />

        {keyPoints.length > 0 ? (
          <div className="space-y-2.5">
            <h2 className="text-sm font-extrabold text-[#1F1F1F]">
              {t('key_points').text}
            </h2>
            <ul className="space-y-2 list-none p-0 m-0">
              {keyPoints.map((pt, i) => (
                <li
                  key={`${i}-${pt.slice(0, 24)}`}
                  className="flex items-start gap-2.5 text-xs text-[#1F1F1F] leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-[#FDECE0] text-[#E85D04] font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="break-words">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {categories.length > 0 ? (
          <section aria-labelledby="related-heading" className="space-y-2">
            <h2
              id="related-heading"
              className="text-sm font-extrabold text-[#1F1F1F]"
            >
              {t('related_categories').text}
            </h2>
            <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
              {categories.map((category) => {
                const key = CATEGORY_LABEL_KEYS[category]
                const label = key ? t(key).text : category
                return (
                  <li
                    key={category}
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#FDECE0] text-[#9A3412]"
                  >
                    {label}
                  </li>
                )
              })}
            </ul>
          </section>
        ) : null}

      </div>

      {relatedHref ? (
        <div className="bg-[#FDECE0] rounded-2xl p-4 border border-[#E85D04]/25 space-y-2.5">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412]">
            {t('related_support_pathway').text}
          </div>
          <p className="text-xs text-[#5C524B] leading-relaxed">
            {t('related_support_blurb').text}
          </p>
          <Link
            to={relatedHref}
            className="flex items-center justify-center min-h-11 w-full py-3 rounded-xl bg-[#E85D04] text-[#1F1F1F] font-bold text-xs"
          >
            {t('related_support').text}
          </Link>
        </div>
      ) : null}

      {reportHref ? (
        <a
          className="block text-center text-xs font-bold text-[#9A3412] underline min-h-11 py-3"
          href={reportHref}
          aria-label={reportLabel}
        >
          {reportLabel}
        </a>
      ) : (
        <p className="text-center text-xs text-[#5C524B] py-2">{reportLabel}</p>
      )}
    </article>
  )
}
