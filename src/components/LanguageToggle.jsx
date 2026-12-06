import { useLanguage } from '../context/LanguageContext.jsx'

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      className="inline-flex items-center gap-1.5"
      role="group"
      aria-label={t('language').text}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`bg-transparent px-0.5 text-xs ${
          language === 'en'
            ? 'font-extrabold text-[#1F1F1F] underline underline-offset-4'
            : 'font-medium text-[#5C524B]'
        }`}
      >
        EN
      </button>
      <span className="text-[#5C524B]" aria-hidden="true">
        ·
      </span>
      <button
        type="button"
        onClick={() => setLanguage('am')}
        aria-pressed={language === 'am'}
        lang="am"
        className={`bg-transparent px-0.5 text-xs ${
          language === 'am'
            ? 'font-extrabold text-[#1F1F1F] underline underline-offset-4'
            : 'font-medium text-[#5C524B]'
        }`}
      >
        አማ
      </button>
    </div>
  )
}
