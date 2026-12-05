import { createContext, useContext, useMemo, useState } from 'react'
import { t as translateKey } from '../utils/localize.js'

const LanguageContext = createContext(null)

/**
 * Language preference lives in React state only.
 * Never written to localStorage or sessionStorage (privacy rule).
 */
export function LanguageProvider({
  children,
  strings = null,
  defaultLanguage = 'en',
  supportedLanguages = ['en', 'am'],
}) {
  const initial =
    supportedLanguages.includes(defaultLanguage) ? defaultLanguage : 'en'
  const [language, setLanguage] = useState(initial)

  const value = useMemo(() => {
    function setLang(next) {
      if (supportedLanguages.includes(next)) {
        setLanguage(next)
      }
    }

    function t(key) {
      return translateKey(strings, key, language)
    }

    return {
      language,
      setLanguage: setLang,
      supportedLanguages,
      strings,
      t,
    }
  }, [language, strings, supportedLanguages])

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
