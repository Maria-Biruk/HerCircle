import { Navigate, useParams } from 'react-router-dom'
import { AudioPlayer } from '../components/AudioPlayer.jsx'
import { BackLink } from '../components/BackLink.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import {
  useAppConfig,
  useAudioCatalog,
  useInfoCards,
} from '../hooks/useAppData.js'
import { findClipForCard } from '../utils/audioClips.js'
import { getCardById } from '../utils/infoCards.js'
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
  const sources = Array.isArray(card.sources) ? card.sources : []
  const categories = Array.isArray(card.links_to_categories)
    ? card.links_to_categories
    : []
  const isDraft = card.status === 'draft'
  const backLabel = t(backLabelKey).text
  const reportLabel = t('report_incorrect').text
  const feedbackMailto =
    config?.report_incorrect_info?.enabled &&
    typeof config?.report_incorrect_info?.feedback_contact === 'string'
      ? config.report_incorrect_info.feedback_contact
      : null
  const reportHref = feedbackMailto
    ? `mailto:${feedbackMailto}?subject=${encodeURIComponent(
        `Incorrect information: ${card.id}`,
      )}`
    : null

  const bodyParagraphs = (body.text || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <article className="space-y-4" lang={language === 'am' ? 'am' : undefined}>
      <BackLink to={backTo} label={backLabel} />

      {isDraft ? (
        <p className="inline-flex text-[10px] font-bold text-[#9A3412] bg-[#FEF3C7] px-2.5 py-1 rounded-full">
          {t('draft_label').text}
        </p>
      ) : null}

      {categories.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {categories.map((category) => {
            const key = CATEGORY_LABEL_KEYS[category]
            const label = key ? t(key).text : category
            return (
              <span
                key={category}
                className="rounded-full bg-[#FDECE0] text-[#9A3412] text-[10px] font-bold px-2.5 py-1"
              >
                {label}
              </span>
            )
          })}
        </div>
      ) : null}

      <h1 className="text-xl font-black text-[#1F1F1F] leading-snug">
        {title.text}
      </h1>

      <div className="bg-white rounded-2xl border border-[#F3DFD1] p-4 space-y-3">
        {bodyParagraphs.map((paragraph, index) => (
          <div key={index} className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-[#FDECE0] text-[#E85D04] font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
              {index + 1}
            </span>
            <p className="text-xs text-[#5C524B] leading-relaxed flex-1 min-w-0">
              {paragraph}
            </p>
          </div>
        ))}
      </div>

      <AudioPlayer clip={clip} />

      {sources.length > 0 ? (
        <section className="space-y-2" aria-labelledby="sources-heading">
          <h2
            id="sources-heading"
            className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]"
          >
            {t('sources_heading').text}
          </h2>
          <ul className="space-y-1.5 text-xs text-[#5C524B]">
            {sources.map((source, index) => {
              const name = source?.name || t('source_label').text
              return (
                <li key={`${name}-${index}`}>
                  {source?.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#E85D04] break-all"
                    >
                      {name}
                    </a>
                  ) : (
                    name
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}

      {reportHref ? (
        <a
          className="inline-block text-[11px] font-bold text-[#E85D04]"
          href={reportHref}
          aria-label={reportLabel}
        >
          {reportLabel}
        </a>
      ) : (
        <p className="text-[11px] text-[#5C524B]">{reportLabel}</p>
      )}
    </article>
  )
}
