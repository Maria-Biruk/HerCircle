import { localize } from '../utils/localize.js'
import { useLanguage } from '../context/LanguageContext.jsx'

/**
 * Calm emergency notice. Numbers come from app_config only.
 * tel: links only for verified emergency_numbers.
 * Pending numbers stay text-only (no tel:).
 */
export function EmergencyBanner({ config }) {
  const { language, t } = useLanguage()

  const verified = Array.isArray(config?.emergency_numbers)
    ? config.emergency_numbers
    : []
  const pending = Array.isArray(config?.emergency_numbers_pending)
    ? config.emergency_numbers_pending
    : []

  const verifiedEntry = verified[0] ?? null
  const pendingEntry = pending[0] ?? null
  const entry = verifiedEntry ?? pendingEntry
  const isVerified = Boolean(verifiedEntry?.phone)

  if (!isVerified || !entry?.phone) {
    return (
      <aside
        className="rounded-2xl bg-[#FDECE0] p-4 space-y-1"
        role="note"
      >
        <p className="m-0 text-sm font-bold text-[#1F1F1F] leading-snug">
          {t('emergency_notice').text}
        </p>
      </aside>
    )
  }

  const label = localize(entry.label, language).text
  const note = isVerified
    ? t('emergency_line_note_verified').text
    : t('emergency_line_note').text
  const bannerParts = t('emergency_banner').text.split('{phone}')

  return (
    <aside className="rounded-2xl bg-[#FDECE0] p-4 space-y-1.5" role="note">
      <p className="m-0 text-sm font-bold text-[#1F1F1F] leading-snug">
        {bannerParts[0]}
        {isVerified ? (
          <a
            className="underline underline-offset-2 font-extrabold text-[#1F1F1F]"
            href={`tel:${entry.phone}`}
          >
            {entry.phone}
          </a>
        ) : (
          <span className="font-extrabold">{entry.phone}</span>
        )}
        {bannerParts[1] ?? ''}
      </p>
      <p className="m-0 text-xs text-[#5C524B] leading-relaxed">
        {label ? `${label}. ` : ''}
        {note}
      </p>
    </aside>
  )
}
