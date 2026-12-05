import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  HeartHandshake,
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
  },
  {
    id: 'options',
    to: '/options',
    icon: HeartHandshake,
    iconTone: 'peach',
    titleKey: 'pillar_options',
    descKey: 'pillar_options_desc',
  },
  {
    id: 'where',
    to: '/services',
    icon: MapPin,
    iconTone: 'dark',
    titleKey: 'pillar_where',
    descKey: 'pillar_where_desc',
  },
  {
    id: 'future',
    to: '/empower',
    icon: Briefcase,
    iconTone: 'peach',
    titleKey: 'pillar_future',
    descKey: 'pillar_future_desc',
  },
]

export function LandingPage() {
  const { language, t } = useLanguage()

  return (
    <div className="space-y-4">
      <section
        className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs space-y-3.5"
        aria-labelledby="landing-title"
      >
        <h1
          id="landing-title"
          className="text-xl font-black text-[#1F1F1F] leading-snug"
          lang={language === 'am' ? 'am' : undefined}
        >
          {language === 'en' ? (
            <>
              Your Rights Matter.{' '}
              <span className="text-[#E85D04]">Knowing Where to Turn</span>{' '}
              Matters Too.
            </>
          ) : (
            t('hero_title').text
          )}
        </h1>

        <p className="text-xs text-[#5C524B] leading-relaxed">
          {t('landing_intro').text}
        </p>

        <Link
          to="/services"
          className="flex items-center justify-center gap-2 w-full min-h-12 py-3.5 px-4 rounded-2xl bg-[#E85D04] text-white text-sm font-bold shadow-xs active:scale-[0.99] transition-transform"
        >
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t('cta_find').text}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
      </section>

      <section aria-labelledby="explore-heading" className="space-y-2.5">
        <h2
          id="explore-heading"
          className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]"
        >
          {t('explore_label').text}
        </h2>
        <div className="space-y-2.5">
          {PILLARS.map((pillar) => (
            <PillarCard
              key={pillar.id}
              to={pillar.to}
              icon={pillar.icon}
              iconTone={pillar.iconTone}
              title={t(pillar.titleKey).text}
              description={t(pillar.descKey).text}
              lang={language}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
