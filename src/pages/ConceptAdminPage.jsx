import { useMemo, useState } from 'react'
import { BackLink } from '../components/BackLink.jsx'
import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { usePendingUpdates, useServices } from '../hooks/useAppData.js'
import { Navigate } from 'react-router-dom'
import './ConceptAdminPage.css'

/**
 * CONCEPT admin approval simulation.
 * Changes live in memory only and reset on reload. Not secure. Not live.
 */
export function ConceptAdminPage() {
  const { demoMode } = useDemoMode()
  const { t } = useLanguage()
  const { data: pendingData, loading, error } = usePendingUpdates()
  const { data: servicesData } = useServices()
  const initialUpdates = useMemo(
    () => (Array.isArray(pendingData?.updates) ? pendingData.updates : []),
    [pendingData],
  )
  const [updates, setUpdates] = useState(null)

  if (!demoMode) {
    return <Navigate to="/" replace />
  }

  const list = updates ?? initialUpdates

  function decide(updateId, decision) {
    setUpdates((current) => {
      const base = current ?? initialUpdates
      return base.map((item) =>
        item.update_id === updateId
          ? {
              ...item,
              status: decision,
              review: {
                ...item.review,
                reviewed_by_role: 'admin (demo)',
                decision,
                reviewed_on: 'session-only',
                reason: 'CONCEPT demo decision (not saved)',
              },
            }
          : item,
      )
    })
  }

  const serviceNameById = new Map(
    (servicesData?.services ?? []).map((service) => [
      service.id,
      service.name?.en || service.id,
    ]),
  )

  return (
    <div className="concept-admin">
      <BackLink to="/" label={t('back_home').text} />
      <p className="concept-admin__banner" role="status">
        {t('concept_banner').text}
      </p>
      <h1>{t('admin_demo_title').text}</h1>
      <p className="concept-admin__intro">{t('admin_demo_intro').text}</p>

      {loading ? <p>{t('loading').text}</p> : null}
      {error ? <p>{t('data_load_error').text}</p> : null}

      {!loading && !error && list.length === 0 ? (
        <p>{t('admin_demo_empty').text}</p>
      ) : null}

      <ul className="concept-admin__list">
        {list.map((update) => {
          const serviceName =
            serviceNameById.get(update.service_id) || update.service_id
          const changeEntries = Object.entries(update.changes || {})

          return (
            <li key={update.update_id} className="concept-admin__card">
              <h2>{serviceName}</h2>
              <p>
                {t('admin_demo_status').text}: {update.status}
              </p>
              <ul>
                {changeEntries.map(([field, change]) => (
                  <li key={field}>
                    <strong>{field}</strong>: {String(change?.old)} →{' '}
                    {String(change?.new)}
                  </li>
                ))}
              </ul>
              {update.status === 'pending' ? (
                <div className="concept-admin__actions">
                  <button
                    type="button"
                    onClick={() => decide(update.update_id, 'approved')}
                    aria-label={`${t('admin_demo_approve').text} ${serviceName}`}
                  >
                    {t('admin_demo_approve').text}
                  </button>
                  <button
                    type="button"
                    className="concept-admin__reject"
                    onClick={() => decide(update.update_id, 'rejected')}
                    aria-label={`${t('admin_demo_reject').text} ${serviceName}`}
                  >
                    {t('admin_demo_reject').text}
                  </button>
                </div>
              ) : (
                <p className="concept-admin__done">
                  {t('admin_demo_decision').text}: {update.review?.decision}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
