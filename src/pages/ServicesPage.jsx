import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import { DirectoryServiceCard } from '../components/DirectoryServiceCard.jsx'
import { ServiceCard } from '../components/ServiceCard.jsx'
import { useDemoMode } from '../context/DemoModeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useServices } from '../hooks/useAppData.js'
import { getDirectoryServices } from '../utils/services.js'
import { localize } from '../utils/localize.js'

const VALID_CATEGORIES = new Set([
  'medical',
  'psychosocial',
  'legal',
  'protection',
])

const REGION_CHIPS = [
  'ALL',
  'Sidama / Hawassa',
  'Addis Ababa',
  'Oromia',
  'National',
]

const CATEGORY_CHIPS = [
  { id: 'ALL', labelKey: 'filter_all_services' },
  { id: 'medical', labelKey: 'filter_medical' },
  { id: 'psychosocial', labelKey: 'filter_psychosocial' },
  { id: 'legal', labelKey: 'filter_legal' },
  { id: 'protection', labelKey: 'filter_protection' },
]

function serviceRegionChip(service) {
  if (service.coverage === 'national') return 'National'
  if (service.region === 'Sidama' || service.city === 'Hawassa') {
    return 'Sidama / Hawassa'
  }
  if (service.city === 'Addis Ababa' || service.region === 'Addis Ababa') {
    return 'Addis Ababa'
  }
  if (service.region === 'Oromia' || service.city === 'Adama') {
    return 'Oromia'
  }
  if (typeof service.region === 'string' && service.region.trim()) {
    return service.region
  }
  return 'ALL'
}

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
  const [regionFilter, setRegionFilter] = useState('ALL')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    const fromUrl = searchParams.get('category')
    setCategoryFilter(
      fromUrl && VALID_CATEGORIES.has(fromUrl) ? fromUrl : 'ALL',
    )
    setSelectedId(null)
  }, [searchParams])

  useEffect(() => {
    setSearchQuery('')
    setRegionFilter('ALL')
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
      if (regionFilter !== 'ALL' && serviceRegionChip(service) !== regionFilter) {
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

  const feedbackMailto =
    config?.report_incorrect_info?.enabled &&
    typeof config?.report_incorrect_info?.feedback_contact === 'string'
      ? config.report_incorrect_info.feedback_contact
      : null

  if (selected) {
    return (
      <div className="space-y-4">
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
    <div className="space-y-3.5">
      <header className="space-y-1">
        <h1
          className="text-xl font-black text-[#1F1F1F]"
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
          className="w-full min-h-11 pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#F3DFD1] text-xs text-[#1F1F1F] placeholder:text-stone-400 focus:outline-none focus:border-[#E85D04]"
          aria-label={t('search_placeholder').text}
        />
      </div>

      <div className="-mx-4 px-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {REGION_CHIPS.map((reg) => (
          <button
            key={reg}
            type="button"
            onClick={() => setRegionFilter(reg)}
            className={`min-h-11 px-3 py-2 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap ${
              regionFilter === reg
                ? 'bg-[#1F1F1F] text-white'
                : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
            }`}
          >
            {reg === 'ALL' ? t('filter_all_regions').text : reg}
          </button>
        ))}
      </div>

      <div className="-mx-4 px-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {CATEGORY_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setCategoryFilter(chip.id)}
            className={`min-h-11 px-3 py-2 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap ${
              categoryFilter === chip.id
                ? 'bg-[#E85D04] text-white'
                : 'bg-white text-[#5C524B] border border-[#F3DFD1]'
            }`}
          >
            {t(chip.labelKey).text}
          </button>
        ))}
      </div>

      {loading ? <p className="text-xs text-[#5C524B]">{t('loading').text}</p> : null}
      {error ? (
        <p className="text-xs text-[#5C524B]">{t('data_load_error').text}</p>
      ) : null}

      {!loading && !error && filtered.length === 0 ? (
        <p className="text-xs text-[#5C524B] bg-white border border-[#F3DFD1] rounded-2xl p-4">
          {t('no_matching_services').text}
        </p>
      ) : null}

      {!loading && !error && filtered.length > 0 ? (
        <ul className="space-y-3 list-none p-0 m-0">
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
