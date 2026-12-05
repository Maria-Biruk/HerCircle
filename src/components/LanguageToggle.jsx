import { useLanguage } from '../context/LanguageContext.jsx'

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      className="inline-flex items-center rounded-full bg-[#FDECE0] p-0.5 border border-[#E85D04]/20 h-11"
      role="group"
      aria-label={t('language').text}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`h-10 min-h-10 min-w-9 px-1.5 rounded-full text-[10px] font-extrabold transition-all ${
          language === 'en' ? 'bg-[#1F1F1F] text-white' : 'text-[#5C524B]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('am')}
        aria-pressed={language === 'am'}
        lang="am"
        className={`h-10 min-h-10 min-w-9 px-1.5 rounded-full text-[10px] font-extrabold transition-all ${
          language === 'am' ? 'bg-[#1F1F1F] text-white' : 'text-[#5C524B]'
        }`}
      >
        አማ
      </button>
    </div>
  )
}
