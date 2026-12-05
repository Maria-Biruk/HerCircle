import { useLanguage } from '../context/LanguageContext.jsx'
import { useDemoMode } from '../context/DemoModeContext.jsx'

/**
 * Global CONCEPT banner while demo mode is on.
 */
export function ConceptDemoBanner() {
  const { demoMode } = useDemoMode()
  const { t } = useLanguage()

  if (!demoMode) return null

  return (
    <div
      className="shrink-0 px-4 py-2 bg-amber-50 border-b border-amber-200 text-[11px] font-bold text-amber-900 text-center"
      role="status"
      aria-live="polite"
    >
      {t('concept_demo_banner').text}
    </div>
  )
}
