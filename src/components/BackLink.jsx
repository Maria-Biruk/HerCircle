import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export function BackLink({ to, label }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F] active:scale-[0.99] mb-3"
    >
      <ArrowLeft className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  )
}
