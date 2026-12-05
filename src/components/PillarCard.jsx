import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const ICON_BOX = {
  peach: 'bg-[#FDECE0] text-[#E85D04]',
  dark: 'bg-[#1F1F1F] text-[#E85D04]',
}

export function PillarCard({
  to,
  icon: Icon,
  iconTone = 'peach',
  title,
  description,
  lang,
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#F3DFD1] shadow-2xs active:scale-[0.99] transition-transform"
      aria-label={title}
      lang={lang === 'am' ? 'am' : undefined}
    >
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${ICON_BOX[iconTone] || ICON_BOX.peach}`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" strokeWidth={2.25} />
      </div>
      <div className="flex-1 min-w-0">
        <span className="block font-bold text-sm text-[#1F1F1F] leading-snug">
          {title}
        </span>
        <span className="block text-xs text-[#5C524B] leading-relaxed mt-0.5 line-clamp-2">
          {description}
        </span>
      </div>
      <ChevronRight
        className="w-5 h-5 text-stone-400 shrink-0"
        aria-hidden="true"
      />
    </Link>
  )
}
