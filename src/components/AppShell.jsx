import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Battery, ExternalLink, Shield, Signal, Wifi, X } from 'lucide-react'
import { BottomNav } from './BottomNav.jsx'
import { HerCircleLogo } from './HerCircleLogo.jsx'
import { LanguageToggle } from './LanguageToggle.jsx'
import { OfflineBanner } from './OfflineBanner.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

const OFFLINE_NEUTRAL_PATH = '/neutral.html'

/**
 * Persistent chrome: brand, language, Quick Exit honesty sheet,
 * and bottom tabs (Home · Rights · Find · More — no Guide).
 */
export function AppShell({ children, neutralUrl }) {
  const { t, language } = useLanguage()
  const [showExitSheet, setShowExitSheet] = useState(false)

  const exitLabel = t('quick_exit').text
  const exitNote = t('quick_exit_note').text
  const appTitle = t('app_title').text

  function handleQuickExit() {
    const offline =
      typeof navigator !== 'undefined' && navigator.onLine === false
    window.location.replace(
      offline ? OFFLINE_NEUTRAL_PATH : neutralUrl || OFFLINE_NEUTRAL_PATH,
    )
  }

  return (
    <>
      <div className="hidden sm:flex lg:hidden items-center justify-between px-7 pt-2.5 pb-1 bg-[#FDF7F2] text-[11px] font-bold text-[#1F1F1F] select-none shrink-0">
        <span>9:41</span>
        <div className="w-24 h-5 bg-[#141110] rounded-full flex items-center justify-end pr-2">
          <span className="w-2 h-2 rounded-full bg-stone-800" />
        </div>
        <div className="flex items-center gap-1.5 text-[#1F1F1F]">
          <Signal className="w-3.5 h-3.5" aria-hidden="true" />
          <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
          <Battery className="w-4 h-4" aria-hidden="true" />
        </div>
      </div>

      <OfflineBanner />

      <header className="bg-[#FDF7F2]/95 backdrop-blur-md border-b border-[#F3DFD1] px-2.5 min-[380px]:px-4 lg:px-8 py-2 lg:py-3 flex items-center justify-between gap-1 shrink-0 z-30 min-w-0 w-full pt-[max(0.5rem,env(safe-area-inset-top))]">
        <Link
          to="/"
          className="flex items-center gap-1.5 text-left min-w-0 min-h-11 flex-1 max-w-[45%] sm:max-w-none"
          aria-label={appTitle}
        >
          <span className="shrink-0">
            <HerCircleLogo size={36} />
          </span>
          <span className="min-w-0 hidden min-[340px]:block">
            <span className="block font-black text-[11px] min-[400px]:text-sm tracking-tight text-[#E85D04] leading-none truncate">
              HER CIRCLE
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 shrink-0">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => setShowExitSheet(true)}
            aria-label={t('quick_exit_how').text}
            title={exitNote}
            className="bg-transparent px-0.5 flex items-center justify-center"
          >
            <Shield className="w-4 h-4 text-[#5C524B]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleQuickExit}
            title={exitNote}
            className="bg-transparent px-0.5 text-xs font-bold text-[#C81E1E]"
          >
            {exitLabel}
          </button>
        </div>
      </header>

      <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar px-4 lg:px-8 pt-4 pb-6 overscroll-y-contain w-full max-w-full">
        <div className="mx-auto w-full max-w-lg sm:max-w-none">
          {children}
        </div>
      </main>

      <BottomNav />

      {showExitSheet ? (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end">
          <div
            className="w-full bg-white rounded-t-3xl p-5 space-y-3.5 shadow-2xl border-t border-[#F3DFD1]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-sheet-title"
            lang={language === 'am' ? 'am' : undefined}
          >
            <div className="w-10 h-1 rounded-full bg-stone-300 mx-auto" />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Shield className="w-5 h-5 text-[#E85D04] shrink-0" />
                <h2
                  id="exit-sheet-title"
                  className="font-extrabold text-sm text-[#1F1F1F]"
                >
                  {t('quick_exit_sheet_title').text}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowExitSheet(false)}
                className="min-h-11 min-w-11 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center"
                aria-label={t('close').text}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[13px] text-[#5C524B] leading-relaxed">
              {t('quick_exit_sheet_body').text}
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowExitSheet(false)}
                className="py-3 rounded-2xl bg-stone-100 text-[#1F1F1F] font-bold text-xs"
              >
                {t('stay_here').text}
              </button>
              <button
                type="button"
                onClick={handleQuickExit}
                className="py-3 rounded-2xl bg-[#C81E1E] text-white font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t('exit_now').text}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
