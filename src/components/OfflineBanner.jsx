import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'

/**
 * Non-alarming offline notice. Hidden automatically when back online.
 */
export function OfflineBanner() {
  const { t } = useLanguage()
  const [offline, setOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  )

  useEffect(() => {
    function handleOnline() {
      setOffline(false)
    }
    function handleOffline() {
      setOffline(true)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    setOffline(!navigator.onLine)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  if (!offline) return null

  return (
    <div
      className="shrink-0 px-4 py-2 bg-stone-100 border-b border-stone-200 text-[11px] font-semibold text-[#5C524B] text-center"
      role="status"
      aria-live="polite"
    >
      {t('offline_banner').text}
    </div>
  )
}
