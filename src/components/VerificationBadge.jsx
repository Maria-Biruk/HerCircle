import { CheckCircle2, Clock, FileCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

/**
 * Status pill: verified | demo | pending.
 * @param {'verified' | 'demo' | 'pending'} status
 */
export function VerificationBadge({ status }) {
  const { t } = useLanguage()

  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E6F4EF] text-[#1F7A5A] border border-[#1F7A5A]/20">
        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          {t('status_field_verified').text}
      </span>
    )
  }

  if (status === 'demo') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
        <FileCheck className="w-3 h-3" aria-hidden="true" />
        {t('status_demo').text}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-700 border border-stone-300">
      <Clock className="w-3 h-3" aria-hidden="true" />
      {t('status_unverified').text}
    </span>
  )
}
