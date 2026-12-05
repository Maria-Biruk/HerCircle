import {
  BookOpen,
  Briefcase,
  HeartHandshake,
  Lock,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { EmergencyBanner } from '../components/EmergencyBanner.jsx'
import { PillarCard } from '../components/PillarCard.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

const PILLARS = [
  {
    id: 'rights',
    to: '/rights',
    icon: BookOpen,
    iconTone: 'peach',
    labelKey: 'pillar_label_01',
    titleKey: 'pillar_rights',
    descKey: 'pillar_rights_desc',
  },
  {
    id: 'options',
    to: '/options',
    icon: HeartHandshake,
    iconTone: 'peach',
    labelKey: 'pillar_label_02',
    titleKey: 'pillar_options',
    descKey: 'pillar_options_desc',
  },
  {
    id: 'where',
    to: '/services',
    icon: MapPin,
    iconTone: 'dark',
    labelKey: 'pillar_label_03',
    titleKey: 'pillar_where',
    descKey: 'pillar_where_desc',
  },
  {
    id: 'future',
    to: '/empower',
    icon: Briefcase,
    iconTone: 'peach',
    labelKey: 'pillar_label_04',
    titleKey: 'pillar_future',
    descKey: 'pillar_future_desc',
  },
]

export function LandingPage({ config }) {
  const { language, t } = useLanguage()

  return (
    <div className="space-y-4">
      <section
        className="bg-white rounded-3xl p-5 border border-[#F3DFD1] shadow-2xs relative overflow-hidden"
        aria-labelledby="landing-title"
      >
        <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#FDECE0] pointer-events-none" />
        <div className="relative space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FDECE0] text-[#9A3412] text-[10px] font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-[#E85D04]" aria-hidden="true" />
            <span>{t('no_login_badge').text}</span>
          </div>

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
          <p className="text-[11px] text-[#5C524B] leading-relaxed">
            {t('not_a_service').text}
          </p>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="space-y-2.5">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04]">
            {t('explore_label').text}
          </span>
          <h2
            id="pillars-heading"
            className="text-base font-extrabold text-[#1F1F1F]"
          >
            {t('pillars_heading').text}
          </h2>
        </div>
        <div className="space-y-2.5">
          {PILLARS.map((pillar) => (
            <PillarCard
              key={pillar.id}
              to={pillar.to}
              icon={pillar.icon}
              iconTone={pillar.iconTone}
              pillarLabel={t(pillar.labelKey).text}
              title={t(pillar.titleKey).text}
              description={t(pillar.descKey).text}
              lang={language}
            />
          ))}
        </div>
      </section>

      <EmergencyBanner config={config} />

      <aside className="rounded-2xl bg-[#1F1F1F] text-white p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
          <h2 className="text-sm font-extrabold">{t('privacy_card_title').text}</h2>
        </div>
        <p className="text-xs text-white/80 leading-relaxed">
          {t('privacy_note').text}
        </p>
        <p className="text-[11px] text-white/60 leading-relaxed">
          {t('works_in_browser_note').text}
        </p>
      </aside>
    </div>
  )
}
