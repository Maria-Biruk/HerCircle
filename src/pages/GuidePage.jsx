import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useServices } from '../hooks/useAppData.js'
import {
  REGION_LABEL_KEYS,
  getDirectoryServices,
  getRegionsForCategory,
} from '../utils/services.js'

const KINDS = [
  { id: 'medical', labelKey: 'need_medical' },
  { id: 'psychosocial', labelKey: 'need_psychosocial' },
  { id: 'legal', labelKey: 'need_legal' },
  { id: 'protection', labelKey: 'need_protection' },
  { id: 'future', labelKey: 'need_future' },
]

function regionChipId(regionKey) {
  if (regionKey === 'national') return 'national'
  if (regionKey === 'Sidama') return 'sidama'
  if (regionKey === 'Addis Ababa') return 'addis'
  if (regionKey === 'Oromia') return 'oromia'
  return regionKey
}

/**
 * Guided Support Discovery. Choices stay in memory for this screen only.
 * It is not triage and it does not ask what happened.
 */
export function GuidePage() {
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const { data, loading, error } = useServices()
  const [kind, setKind] = useState(null)

  const services = useMemo(
    () => getDirectoryServices(data, { demoMode: false }),
    [data],
  )
  const regions = useMemo(() => {
    if (!kind || kind === 'future') return []
    const seen = new Set()
    return getRegionsForCategory(services, kind)
      .map(regionChipId)
      .filter((id) => {
        if (seen.has(id)) return false
        seen.add(id)
        return true
      })
  }, [services, kind])

  function chooseKind(id) {
    if (id === 'future') {
      navigate('/empower')
      return
    }
    setKind(id)
  }

  function openDirectory(regionId) {
    const params = new URLSearchParams({ category: kind, region: regionId })
    navigate(`/services?${params.toString()}`)
  }

  return (
    <div className="space-y-4" lang={language === 'am' ? 'am' : undefined}>
      <button
        type="button"
        onClick={() => (kind ? setKind(null) : navigate(-1))}
        className="inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F]"
      >
        <ArrowLeft className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
        <span>{t('back').text}</span>
      </button>

      <header className="space-y-1">
        <h1 className="text-xl font-black text-[#1F1F1F]">
          {kind ? t('choose_region').text : t('discovery_title').text}
        </h1>
        <p className="text-xs text-[#5C524B] leading-relaxed">
          {t('discovery_note').text}
        </p>
      </header>

      {loading ? <p className="text-xs text-[#5C524B]">{t('loading').text}</p> : null}
      {error ? <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p> : null}

      {!kind ? (
        <ul className="space-y-2.5 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0 list-none p-0 m-0">
          {KINDS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => chooseKind(item.id)}
                className="w-full text-left min-h-12 p-4 rounded-2xl bg-white border border-[#F3DFD1] font-bold text-sm text-[#1F1F1F] active:scale-[0.99]"
              >
                {t(item.labelKey).text}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="space-y-3">
          {kind === 'medical' ? (
            <Link
              to="/rights/sexual-violence-pep"
              className="block p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs font-bold text-amber-950 leading-relaxed"
            >
              {t('time_sensitive_option').text}
            </Link>
          ) : null}
          {regions.length === 0 && !loading ? (
            <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
              {t('no_services_yet').text}
            </p>
          ) : (
            <ul className="space-y-2.5 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0 list-none p-0 m-0">
              {regions.map((regionId) => {
                const labelKey = REGION_LABEL_KEYS[regionId]
                const label = labelKey ? t(labelKey).text : regionId
                return (
                  <li key={regionId}>
                    <button
                      type="button"
                      onClick={() => openDirectory(regionId)}
                      className="w-full text-left min-h-12 p-4 rounded-2xl bg-white border border-[#F3DFD1] font-bold text-sm text-[#1F1F1F]"
                    >
                      {label}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
