import { createContext, useContext, useState } from 'react'

const OfflineMarksContext = createContext(null)

/**
 * In-memory “save for offline” marks only (no localStorage).
 * Resets on reload — PWA already precaches published content.
 */
export function OfflineMarksProvider({ children }) {
  const [savedIds, setSavedIds] = useState(() => new Set())

  function toggleSave(id) {
    setSavedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function isSaved(id) {
    return savedIds.has(id)
  }

  return (
    <OfflineMarksContext.Provider value={{ isSaved, toggleSave, savedIds }}>
      {children}
    </OfflineMarksContext.Provider>
  )
}

export function useOfflineMarks() {
  const ctx = useContext(OfflineMarksContext)
  if (!ctx) {
    return {
      isSaved: () => false,
      toggleSave: () => {},
      savedIds: new Set(),
    }
  }
  return ctx
}
