import { NavLink } from 'react-router-dom'
import { BookOpen, Home, MapPin, MoreHorizontal } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const TABS = [
  { to: '/', end: true, icon: Home, labelKey: 'tab_home' },
  { to: '/rights', end: false, icon: BookOpen, labelKey: 'tab_rights' },
  { to: '/services', end: false, icon: MapPin, labelKey: 'tab_find' },
  { to: '/more', end: false, icon: MoreHorizontal, labelKey: 'tab_more' },
]

/**
 * Bottom tabs: Home · Rights · Find · More (no Guide).
 */
export function BottomNav() {
  const { t } = useLanguage()

  return (
    <nav
      aria-label={t('primary_nav').text}
      className="bg-white/95 backdrop-blur-md border-t border-[#F3DFD1] px-1 min-[380px]:px-2 lg:px-8 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:pb-3 lg:pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0 z-30 w-full"
    >
      <div className="grid grid-cols-4 gap-0.5 min-[380px]:gap-1 w-full max-w-lg lg:max-w-3xl mx-auto">
        {TABS.map((tab) => {
          const Icon = tab.icon
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center min-h-14 py-1 rounded-2xl transition-all active:scale-95 min-w-0 ${
                  isActive ? 'text-[#E85D04]' : 'text-[#5C524B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`relative p-1.5 rounded-xl transition-colors ${
                      isActive ? 'bg-[#FDECE0]' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                    {tab.to === '/more' ? (
                      <span
                        className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#E85D04]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <span className="text-[10px] min-[380px]:text-[11px] lg:text-xs font-bold mt-0.5 tracking-tight truncate max-w-full px-0.5">
                    {t(tab.labelKey).text}
                  </span>
                </>
              )}
            </NavLink>
          )
        })}
      </div>
      <div className="hidden sm:block lg:hidden w-32 h-1 bg-[#1F1F1F]/25 rounded-full mx-auto mt-2" />
    </nav>
  )
}
