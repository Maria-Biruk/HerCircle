import { Link } from 'react-router-dom'
import {
  Briefcase,
  ChevronRight,
  HeartHandshake,
  Lock,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'

const LINKS = [
  {
    to: '/options',
    icon: HeartHandshake,
    titleKey: 'pillar_options',
    descKey: 'pillar_options_desc',
  },
  {
    to: '/empower',
    icon: Briefcase,
    titleKey: 'pillar_future',
    descKey: 'pillar_future_desc',
  },
]

export function MorePage() {
  const { language, t } = useLanguage()

  return (
    <div className="space-y-4">
      <div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
          {t('more_label').text}
        </span>
        <h1 className="text-xl font-black text-[#1F1F1F]">
          {t('more_title').text}
        </h1>
        <p className="text-xs text-[#5C524B] mt-1 leading-relaxed">
          {t('more_intro').text}
        </p>
      </div>

      <ul className="space-y-2.5 list-none p-0 m-0">
        {LINKS.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#F3DFD1] shadow-2xs active:scale-[0.99]"
                lang={language === 'am' ? 'am' : undefined}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FDECE0] text-[#E85D04] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block font-bold text-sm text-[#1F1F1F]">
                    {t(item.titleKey).text}
                  </span>
                  <span className="block text-xs text-[#5C524B] line-clamp-2 mt-0.5">
                    {t(item.descKey).text}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-stone-400 shrink-0" />
              </Link>
            </li>
          )
        })}
      </ul>

      <aside className="rounded-2xl bg-[#1F1F1F] text-white p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
          <h2 className="text-sm font-extrabold">
            {t('privacy_card_title').text}
          </h2>
        </div>
        <p className="text-xs text-white/80 leading-relaxed">
          {t('privacy_note').text}
        </p>
      </aside>
    </div>
  )
}
