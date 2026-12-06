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
  accent,
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3.5 p-4 pl-5 rounded-2xl bg-white border border-[#F3DFD1] shadow-sm active:scale-[0.98] transition-transform relative overflow-hidden"
      aria-label={title}
      lang={lang === 'am' ? 'am' : undefined}
    >
      {/* Left accent bar for variety */}
      {accent ? (
        <span
          className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
          style={{ backgroundColor: accent }}
          aria-hidden="true"
        />
      ) : null}
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${ICON_BOX[iconTone] || ICON_BOX.peach}`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" strokeWidth={2.25} />
      </div>
      <div className="flex-1 min-w-0">
        <span className="block font-bold text-sm text-[#1F1F1F] leading-snug">
          {title}
        </span>
        <span className="block text-[13px] text-[#5C524B] leading-relaxed mt-0.5 line-clamp-2">
          {description}
        </span>
      </div>
      <ChevronRight
        className="w-4.5 h-4.5 text-stone-300 shrink-0"
        aria-hidden="true"
      />
    </Link>
  )
}
