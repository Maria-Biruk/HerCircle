import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import './OfflineBanner.css'

/**
 * Non-alarming offline notice. Hidden automatically when back online.
 * Does not store any user data.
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
    <div className="offline-banner" role="status" aria-live="polite">
      {t('offline_banner').text}
    </div>
  )
}
