import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useJsonData } from './useJsonData.js'

/** App configuration (Quick Exit URL, languages, emergency slots). */
export function useAppConfig() {
  return useJsonData('/data/app_config.json')
}

/** Interface strings (English + Amharic). */
export function useUiStrings() {
  return useJsonData('/data/ui_strings.json')
}

/**
 * Service directory.
 * Demo mode loads fictional records from data/demo/demo_services.json only.
 */
export function useServices() {
  const { demoMode } = useDemoMode()
  return useJsonData(
    demoMode ? '/data/demo/demo_services.json' : '/data/services.json',
  )
}

/** Information cards (no demo file exists — always public file). */
export function useInfoCards() {
  return useJsonData('/data/info_cards.json')
}

/** Understand Your Options pathway pages. */
export function useSupportPathways() {
  return useJsonData('/data/support_pathways.json')
}

/** Build Your Future resources (no demo file — unpublished rows used in demo mode). */
export function useEmpowermentResources() {
  return useJsonData('/data/empowerment_resources.json')
}

/** Build Your Future structured skill sections & categories. */
export function useEmpowermentSkills() {
  return useJsonData('/data/empowerment_skills.json')
}

/** Audio clip metadata. */
export function useAudioCatalog() {
  return useJsonData('/data/audio.json')
}

/** Pending updates for the CONCEPT admin demo only. */
export function usePendingUpdates() {
  return useJsonData('/data/demo/pending_updates.json')
}
