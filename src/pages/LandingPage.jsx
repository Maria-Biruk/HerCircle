import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  HeartHandshake,
  Lock,
  MapPin,
} from 'lucide-react'
import { PillarCard } from '../components/PillarCard.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

const PILLARS = [
  {
    id: 'rights',
    to: '/rights',
    icon: BookOpen,
    iconTone: 'peach',
    titleKey: 'pillar_rights',
    descKey: 'pillar_rights_desc',
    accent: '#E85D04',
  },
  {
    id: 'options',
    to: '/options',
    icon: HeartHandshake,
    iconTone: 'peach',
    titleKey: 'pillar_options',
    descKey: 'pillar_options_desc',
    accent: '#D97706',
  },
  {
    id: 'where',
    to: '/services',
    icon: MapPin,
    iconTone: 'dark',
    titleKey: 'pillar_where',
    descKey: 'pillar_where_desc',
    accent: '#1F7A5A',
  },
  {
    id: 'future',
    to: '/empower',
    icon: Briefcase,
    iconTone: 'peach',
    titleKey: 'pillar_future',
    descKey: 'pillar_future_desc',
    accent: '#9A3412',
  },
]

export function LandingPage() {
  const { language, t } = useLanguage()

  return (
    <div className="space-y-6 fade-in">
      {/* Hero section — warm, breathing room */}
      <section
        className="bg-white rounded-3xl p-6 border border-[#F3DFD1] shadow-sm space-y-4"
        aria-labelledby="landing-title"
      >
        {/* Warm greeting line */}
        <p className="text-[13px] text-[#9A3412] font-semibold tracking-wide">
          {language === 'am' ? 'ደህና መጡ' : 'You are not alone'}
        </p>

        <h1
          id="landing-title"
          className="text-[22px] lg:text-3xl font-black text-[#1F1F1F] leading-snug"
          lang={language === 'am' ? 'am' : undefined}
        >
          {language === 'en' ? (
            <>
              Your Rights Matter.{' '}
              <span className="text-[#E85D04] relative inline">
                Knowing Where to Turn
              </span>{' '}
              Matters Too.
            </>
          ) : (
            t('hero_title').text
          )}
        </h1>

        <p className="text-[13px] text-[#5C524B] leading-relaxed">
          {t('landing_intro').text}
        </p>

        <div className="pt-1">
          <Link
            to="/guide"
            className="flex items-center justify-center gap-2 w-full min-h-12 py-3.5 px-4 rounded-2xl bg-[#E85D04] text-white text-sm font-bold shadow-md shadow-orange-200/50 active:scale-[0.98] transition-transform"
          >
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('cta_find').text}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Pillars */}
      <section aria-labelledby="explore-heading" className="space-y-3">
        <h2
          id="explore-heading"
          className="text-[13px] font-bold text-[#5C524B] flex items-center gap-2"
        >
          <span
            className="w-5 h-[2px] bg-[#E85D04] rounded-full"
            aria-hidden="true"
          />
          {t('explore_label').text}
        </h2>
        <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
          {PILLARS.map((pillar) => (
            <PillarCard
              key={pillar.id}
              to={pillar.to}
              icon={pillar.icon}
              iconTone={pillar.iconTone}
              title={t(pillar.titleKey).text}
              description={t(pillar.descKey).text}
              lang={language}
              accent={pillar.accent}
            />
          ))}
        </div>
      </section>

      {/* Trust note — visible on landing */}
      <div className="flex items-start gap-2.5 px-4 py-3.5 rounded-2xl bg-[#1F1F1F] text-white/90">
        <Lock className="w-4 h-4 text-[#E85D04] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[12px] leading-relaxed">
          {t('privacy_note').text}
        </p>
      </div>
    </div>
  )
}
