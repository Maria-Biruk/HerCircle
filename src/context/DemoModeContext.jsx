import { createContext, useContext, useMemo, useState } from 'react'

const DemoModeContext = createContext(null)

/**
 * Concept demo mode for judges/presentation.
 * State lives in memory only — never localStorage/sessionStorage.
 *
 * Wired demo files:
 * - /data/demo/demo_services.json
 * - /data/demo/pending_updates.json (admin concept page)
 *
 * Missing (flagged, not invented):
 * - no demo info_cards.json
 * - no demo empowerment_resources.json (unpublished main-file rows used instead)
 */
export function DemoModeProvider({ children }) {
  const [demoMode, setDemoMode] = useState(false)

  const value = useMemo(
    () => ({
      demoMode,
      enableDemoMode: () => setDemoMode(true),
      disableDemoMode: () => setDemoMode(false),
      toggleDemoMode: () => setDemoMode((current) => !current),
    }),
    [demoMode],
  )

  return (
    <DemoModeContext.Provider value={value}>{children}</DemoModeContext.Provider>
  )
}

export function useDemoMode() {
  const ctx = useContext(DemoModeContext)
  if (!ctx) {
    throw new Error('useDemoMode must be used within DemoModeProvider')
  }
  return ctx
}
