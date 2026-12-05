import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

/**
 * Discreet footer control for judges/presentation.
 * Demo mode swaps directory JSON only — no admin portal.
 */
export function DemoModeToggle() {
  const { demoMode, enableDemoMode, disableDemoMode } = useDemoMode()
  const { t } = useLanguage()

  return (
    <footer className="mt-8 pt-4 border-t border-[#F3DFD1] flex flex-wrap gap-2 justify-center">
      {demoMode ? (
        <button
          type="button"
          className="min-h-11 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900"
          onClick={disableDemoMode}
          aria-label={t('exit_concept_demo').text}
        >
          {t('exit_concept_demo').text}
        </button>
      ) : (
        <button
          type="button"
          className="min-h-11 px-3 py-2 rounded-xl bg-[#FDF7F2] border border-[#F3DFD1] text-[11px] font-bold text-[#5C524B]"
          onClick={enableDemoMode}
          aria-label={t('view_concept_demo').text}
        >
          {t('view_concept_demo').text}
        </button>
      )}
    </footer>
  )
}
