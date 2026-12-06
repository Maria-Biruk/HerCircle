import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import { DirectoryServiceCard } from '../components/DirectoryServiceCard.jsx'
import { ServiceCard } from '../components/ServiceCard.jsx'
import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useServices } from '../hooks/useAppData.js'
import {
  REGION_LABEL_KEYS,
  getDirectoryServices,
  serviceRegionId,
} from '../utils/services.js'
import { localize } from '../utils/localize.js'

const VALID_CATEGORIES = new Set([
  'medical',
  'psychosocial',
  'legal',
  'protection',
])

const REGION_CHIPS = ['all', 'sidama', 'addis', 'oromia', 'national']

const CATEGORY_CHIPS = [
  { id: 'ALL', labelKey: 'filter_all_services' },
  { id: 'medical', labelKey: 'filter_medical' },
  { id: 'psychosocial', labelKey: 'filter_psychosocial' },
  { id: 'legal', labelKey: 'filter_legal' },
  { id: 'protection', labelKey: 'filter_protection' },
]

/**
 * Find Where to Go — searchable directory with region/service filters.
 * Choices live in React state only (never localStorage).
 */
export function ServicesPage({ config }) {
  const { language, t } = useLanguage()
  const { demoMode } = useDemoMode()
  const { data, loading, error } = useServices()
  const [searchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [regionFilter, setRegionFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    const fromUrl = searchParams.get('category')
    setCategoryFilter(
      fromUrl && VALID_CATEGORIES.has(fromUrl) ? fromUrl : 'ALL',
    )
    const region = searchParams.get('region')
    setRegionFilter(region && region !== 'all' ? region : 'all')
    setSelectedId(null)
  }, [searchParams])

  useEffect(() => {
    setSearchQuery('')
    setRegionFilter('all')
    setSelectedId(null)
  }, [demoMode])

  const directory = useMemo(
    () => getDirectoryServices(data, { demoMode }),
    [data, demoMode],
  )

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return directory.filter((service) => {
      if (categoryFilter !== 'ALL' && service.category !== categoryFilter) {
        return false
      }
      if (regionFilter !== 'all' && serviceRegionId(service) !== regionFilter) {
        return false
      }
      if (!q) return true
      const name = localize(service.name, language).text.toLowerCase()
      const desc = localize(service.description, language).text.toLowerCase()
      const city = (service.city || '').toLowerCase()
      const region = (service.region || '').toLowerCase()
      return (
        name.includes(q) ||
        desc.includes(q) ||
        city.includes(q) ||
        region.includes(q)
      )
    })
  }, [directory, categoryFilter, regionFilter, searchQuery, language])

  const selected = selectedId
    ? directory.find((s) => s.id === selectedId) || null
    : null

  const reportInfo = config?.report_incorrect_info
  const feedbackMailto =
    reportInfo?.enabled &&
    typeof reportInfo.channel === 'string' &&
    reportInfo.channel.trim() !== '' &&
    typeof reportInfo.feedback_contact === 'string'
      ? reportInfo.feedback_contact
      : null

  if (selected) {
    return (
      <div className="space-y-4 lg:max-w-3xl">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F]"
        >
          <ArrowLeft className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
          <span>{t('back_to_directory').text}</span>
        </button>
        <ServiceCard service={selected} feedbackMailto={feedbackMailto} />
      </div>
    )
  }

  return (
    <div className="space-y-3.5 fade-in">
      <header className="space-y-1.5">
        <h1
          className="text-[22px] font-black text-[#1F1F1F]"
          lang={language === 'am' ? 'am' : undefined}
        >
          {t('pillar_where').text}
        </h1>
      </header>

      <div className="relative">
        <Search
          className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('search_placeholder').text}
          className="w-full min-h-11 pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#F3DFD1] text-[13px] text-[#1F1F1F] placeholder:text-stone-400 focus:outline-none focus:border-[#E85D04] transition-colors"
          aria-label={t('search_placeholder').text}
        />
      </div>

      <div className="-mx-4 px-4 lg:mx-0 lg:px-0 flex items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible no-scrollbar">
        {REGION_CHIPS.map((reg) => (
          <button
            key={reg}
            type="button"
            onClick={() => setRegionFilter(reg)}
            className={`chip-press min-h-11 px-3 py-2 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap ${
              regionFilter === reg
                ? 'bg-[#1F1F1F] text-white shadow-sm'
                : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
            }`}
          >
            {t(REGION_LABEL_KEYS[reg] || 'filter_all_regions').text}
          </button>
        ))}
      </div>

      <div className="-mx-4 px-4 lg:mx-0 lg:px-0 flex items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible no-scrollbar">
        {CATEGORY_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setCategoryFilter(chip.id)}
            className={`chip-press min-h-11 px-3 py-2 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap ${
              categoryFilter === chip.id
                ? 'bg-[#E85D04] text-white shadow-sm'
                : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
            }`}
          >
            {t(chip.labelKey).text}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="shimmer h-20 w-full" />
          <div className="shimmer h-20 w-full" />
        </div>
      ) : null}
      {error ? (
        <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
      ) : null}

      {!loading && !error && filtered.length === 0 ? (
        <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
          {t('no_matching_services').text}
        </p>
      ) : null}

      {!loading && !error && filtered.length > 0 ? (
        <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0 list-none p-0 m-0">
          {filtered.map((service) => (
            <li key={service.id}>
              <DirectoryServiceCard
                service={service}
                onDetails={(s) => setSelectedId(s.id)}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
