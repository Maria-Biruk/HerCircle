import { useLanguage } from '../context/LanguageContext.jsx'
import { useDemoMode } from '../context/DemoModeContext.jsx'
import './ConceptDemoBanner.css'

/**
 * Global CONCEPT banner while demo mode is on.
 * Amber, non-alarming — distinct from Quick Exit crimson.
 */
export function ConceptDemoBanner() {
  const { demoMode } = useDemoMode()
  const { t } = useLanguage()

  if (!demoMode) return null

  return (
    <div className="concept-demo-banner" role="status" aria-live="polite">
      {t('concept_demo_banner').text}
    </div>
  )
}
