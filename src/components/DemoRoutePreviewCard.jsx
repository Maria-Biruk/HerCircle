import { useRef, useState } from 'react'
import {
  ExternalLink,
  Hand,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { localize } from '../utils/localize.js'

const MIN_ZOOM = 0.85
const MAX_ZOOM = 2.6
const ZOOM_STEP = 0.25

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function GandhiSchematicMap() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full select-none"
      role="img"
      aria-label="Gandhi Memorial Hospital (One-Stop Center) schematic route from Ras Desta Damtew St"
    >
      <rect width="420" height="260" fill="#ECEAE3" />

      <path d="M10 10H108L88 70H10Z" fill="#DFDDD4" />
      <path d="M122 10H236L208 78H102Z" fill="#DFDDD4" />
      <path d="M250 10H365L332 80H228Z" fill="#DFDDD4" />
      <path d="M12 86H84L126 146H50L12 118Z" fill="#DFDDD4" />
      <path d="M62 162L134 152L164 198L108 238L44 218Z" fill="#EFE8D2" />
      <path d="M120 245L176 208L216 250Z" fill="#DFDDD4" />

      <path
        d="M348 84C374 56 410 38 420 35V166C386 154 344 128 348 84Z"
        fill="#CFE8CB"
      />
      <path
        d="M276 244C318 228 362 198 420 176V260H268Z"
        fill="#D5E7CE"
      />

      <path
        d="M174 146L278 96L318 156L218 214Z"
        fill="#F4D7D0"
        stroke="#E4B8AE"
        strokeWidth="1.5"
      />
      <rect
        x="216"
        y="138"
        width="44"
        height="26"
        rx="4"
        transform="rotate(-24 238 151)"
        fill="#EFC2B8"
      />

      <path
        d="M-10 172L344 -8"
        stroke="#A4B7C9"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M-10 172L344 -8"
        stroke="#F7F5EE"
        strokeWidth="1.5"
        strokeOpacity="0.65"
      />
      <path
        d="M72 4L198 258"
        stroke="#FFFFFF"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M364 -6C334 52 328 112 346 164C358 198 332 238 308 264"
        stroke="#FFFFFF"
        strokeWidth="12"
        fill="none"
      />
      <path
        d="M142 158L192 216L330 144"
        stroke="#FFFFFF"
        strokeWidth="10"
        fill="none"
        strokeLinejoin="round"
      />

      <g transform="translate(202 68) rotate(-26.5)">
        <text
          x="0"
          y="0"
          fill="#373430"
          fontSize="11"
          fontWeight="700"
          textAnchor="middle"
        >
          Ras Desta Damtew St
        </text>
      </g>

      <g transform="translate(154 24)">
        <circle cx="0" cy="0" r="6.5" fill="#6E737B" />
        <circle cx="0" cy="0" r="2.2" fill="#FFFFFF" />
        <text x="12" y="-1" fill="#3D3833" fontSize="10" fontWeight="600">
          Ethiopian Red
        </text>
        <text x="12" y="11" fill="#3D3833" fontSize="10" fontWeight="600">
          Cross Society H/Q
        </text>
      </g>

      <text x="342" y="232" fill="#466942" fontSize="11" fontWeight="700">
        Stadium
      </text>

      <path
        d="M150 118L182 174L244 148"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M150 118L182 174L244 148"
        fill="none"
        stroke="#DBEAFE"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx="150"
        cy="118"
        r="6.5"
        fill="#2563EB"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
      <rect
        x="24"
        y="108"
        width="116"
        height="20"
        rx="6"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <text
        x="82"
        y="121"
        fill="#1F1F1F"
        fontSize="9.5"
        fontWeight="700"
        textAnchor="middle"
      >
        Ras Desta Damtew St
      </text>

      <g transform="translate(142 162) rotate(60)">
        <text x="0" y="0" fill="#1E40AF" fontSize="9.5" fontWeight="800">
          320 m
        </text>
      </g>
      <rect
        x="176"
        y="179"
        width="84"
        height="19"
        rx="6"
        fill="#FFFFFF"
        fillOpacity="0.94"
        stroke="#D6D3CD"
        strokeWidth="0.8"
      />
      <text
        x="218"
        y="192"
        fill="#1F1F1F"
        fontSize="9.5"
        fontWeight="700"
        textAnchor="middle"
      >
        4 min • 320 m
      </text>

      <g transform="translate(284 106)">
        <circle
          cx="0"
          cy="0"
          r="8"
          fill="#B91C1C"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <rect x="-1.2" y="-4" width="2.4" height="8" fill="#FFFFFF" />
        <rect x="-4" y="-1.2" width="8" height="2.4" fill="#FFFFFF" />
      </g>

      <g transform="translate(244 146)">
        <ellipse cx="0" cy="4" rx="11" ry="5" fill="#B91C1C" fillOpacity="0.25" />
        <path
          d="M0 -30C-9.5 -30 -17 -22.5 -17 -13C-17 -3 0 2 0 2C0 2 17 -3 17 -13C17 -22.5 9.5 -30 0 -30Z"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="0" cy="-13" r="5.5" fill="#7F1D1D" />
      </g>
      <text x="266" y="146" fill="#7F1D1D" fontSize="10.5" fontWeight="800">
        Gandhi Memorial
      </text>
      <text x="266" y="159" fill="#7F1D1D" fontSize="10.5" fontWeight="800">
        Hospital (OSC)
      </text>
    </svg>
  )
}

function EwlaSchematicMap() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full select-none"
      role="img"
      aria-label="Ethiopian Women Lawyers Association (EWLA) schematic route near Fitawrari Damtew St"
    >
      <rect width="420" height="260" fill="#ECEAE3" />

      <path d="M12 10H108L72 56H12Z" fill="#DFDDD4" />
      <path d="M122 10H220L178 66H90Z" fill="#DFDDD4" />
      <path d="M12 72H76L144 144L82 214L12 146Z" fill="#DFDDD4" />
      <path d="M108 82L174 82L196 112L144 152Z" fill="#EFE8D2" />
      <path d="M236 10H342L310 56H212Z" fill="#DFDDD4" />
      <path d="M220 96L302 152L242 246L164 192Z" fill="#DFDDD4" />
      <path d="M316 164L408 214V250H262Z" fill="#DFDDD4" />
      <path d="M276 74L336 114L312 142L252 102Z" fill="#EFE8D2" />

      <path
        d="M150 264L306 -12"
        stroke="#A4B7C9"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M258 48L428 156"
        stroke="#A4B7C9"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M-8 144L174 264"
        stroke="#B8C7D6"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M42 4L254 202"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M198 62L364 188"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <text x="16" y="16" fill="#5C524B" fontSize="9.5" fontWeight="600">
        Apartments
      </text>

      <text x="292" y="42" fill="#2563EB" fontSize="9.5" fontWeight="600">
        Mesay Electronics
      </text>

      <g transform="translate(186 104)">
        <circle cx="0" cy="0" r="6.5" fill="#6E737B" />
        <circle cx="0" cy="0" r="2.2" fill="#FFFFFF" />
        <text
          x="-12"
          y="4"
          fill="#3D3833"
          fontSize="9.5"
          fontWeight="600"
          textAnchor="end"
        >
          Fitawrari Damtew St
        </text>
      </g>

      <g transform="translate(46 238)">
        <circle cx="0" cy="0" r="6" fill="#6E737B" />
        <circle cx="0" cy="0" r="2" fill="#FFFFFF" />
        <text x="10" y="3" fill="#3D3833" fontSize="9.5" fontWeight="600">
          Nathan Tech
        </text>
      </g>

      <path
        d="M274 24L236 86L136 226L112 204"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M274 24L236 86L136 226L112 204"
        fill="none"
        stroke="#DBEAFE"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx="236"
        cy="86"
        r="6.5"
        fill="#2563EB"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />

      <g transform="translate(90 176)">
        <ellipse cx="0" cy="4" rx="11" ry="5" fill="#B91C1C" fillOpacity="0.25" />
        <path
          d="M0 -30C-9.5 -30 -17 -22.5 -17 -13C-17 -3 0 2 0 2C0 2 17 -3 17 -13C17 -22.5 9.5 -30 0 -30Z"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="0" cy="-13" r="5.5" fill="#7F1D1D" />
      </g>

      <rect
        x="102"
        y="148"
        width="148"
        height="34"
        rx="6"
        fill="#FFFFFF"
        fillOpacity="0.88"
      />
      <text x="108" y="160" fill="#7F1D1D" fontSize="9.5" fontWeight="800">
        Ethiopian Women Lawyers
      </text>
      <text x="108" y="171" fill="#7F1D1D" fontSize="9.5" fontWeight="800">
        Association (EWLA)
      </text>
      <text x="108" y="181" fill="#5C524B" fontSize="8.5" fontWeight="600">
        EWLA Office
      </text>
    </svg>
  )
}

function NewaSchematicMap() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full select-none"
      role="img"
      aria-label="Network of Ethiopian Women's Associations (NEWA) schematic location in Kebele 24, Addis Ababa"
    >
      <rect width="420" height="260" fill="#ECEAE3" />

      <rect x="16" y="14" width="136" height="90" rx="8" fill="#DFDDD4" />
      <rect x="196" y="14" width="150" height="90" rx="8" fill="#EFE8D2" />
      <rect x="16" y="148" width="136" height="94" rx="8" fill="#DFDDD4" />
      <rect x="196" y="148" width="160" height="94" rx="8" fill="#F4D7D0" />

      {/* Main avenue + cross street */}
      <path d="M-8 126H428" stroke="#A4B7C9" strokeWidth="20" />
      <path d="M-8 126H428" stroke="#F7F5EE" strokeWidth="1.5" strokeOpacity="0.65" />
      <path d="M172 -8V268" stroke="#FFFFFF" strokeWidth="14" />

      {/* Kebele 24 pill */}
      <rect x="24" y="24" width="112" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="80" y="38" fill="#373430" fontSize="10" fontWeight="700" textAnchor="middle">
        Kebele 24 • Addis Ababa
      </text>

      {/* Gibson Academy landmark */}
      <g transform="translate(262 66)">
        <circle cx="0" cy="0" r="6.5" fill="#6E737B" />
        <circle cx="0" cy="0" r="2.2" fill="#FFFFFF" />
        <rect x="-54" y="-30" width="108" height="20" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
        <text x="0" y="-17" fill="#1F1F1F" fontSize="9.5" fontWeight="700" textAnchor="middle">
          Gibson Academy
        </text>
      </g>

      {/* Dashed connector ("in front of Gibson Academy") */}
      <path
        d="M262 76V174"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M262 76V174"
        fill="none"
        stroke="#DBEAFE"
        strokeWidth="2.2"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <circle cx="262" cy="126" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.2" />

      {/* NEWA destination pin */}
      <g transform="translate(262 182)">
        <ellipse cx="0" cy="4" rx="11" ry="5" fill="#B91C1C" fillOpacity="0.25" />
        <path
          d="M0 -30C-9.5 -30 -17 -22.5 -17 -13C-17 -3 0 2 0 2C0 2 17 -3 17 -13C17 -22.5 9.5 -30 0 -30Z"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="0" cy="-13" r="5.5" fill="#7F1D1D" />
      </g>

      <rect x="198" y="196" width="136" height="32" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="266" y="210" fill="#7F1D1D" fontSize="10" fontWeight="800" textAnchor="middle">
        NEWA Office
      </text>
      <text x="266" y="222" fill="#5C524B" fontSize="8.8" fontWeight="600" textAnchor="middle">
        In front of Gibson Academy
      </text>
    </svg>
  )
}

function SetaweetSchematicMap() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full select-none"
      role="img"
      aria-label="Setaweet Movement schematic location at Hayahulet (22), Comet Building, Addis Ababa"
    >
      <rect width="420" height="260" fill="#ECEAE3" />

      <path d="M12 12H150L128 96H12Z" fill="#DFDDD4" />
      <path d="M180 12H352L326 96H164Z" fill="#EFE8D2" />
      <path d="M12 146H126L106 246H12Z" fill="#DFDDD4" />
      <path d="M168 144H342L320 246H146Z" fill="#F4D7D0" />

      {/* Hayahulet avenue & crossroad */}
      <path d="M-10 120H428" stroke="#A4B7C9" strokeWidth="20" />
      <path d="M-10 120H428" stroke="#F7F5EE" strokeWidth="1.5" strokeOpacity="0.65" />
      <path d="M164 -8L116 268" stroke="#A4B7C9" strokeWidth="16" />

      {/* Area label */}
      <rect x="20" y="22" width="118" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="79" y="36" fill="#373430" fontSize="9.8" fontWeight="700" textAnchor="middle">
        Hayahulet (22) Area
      </text>

      {/* Route connector */}
      <path
        d="M142 120H234V176"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M142 120H234V176"
        fill="none"
        stroke="#DBEAFE"
        strokeWidth="2.2"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="142" cy="120" r="6.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* Setaweet destination pin */}
      <g transform="translate(234 176)">
        <ellipse cx="0" cy="4" rx="11" ry="5" fill="#B91C1C" fillOpacity="0.25" />
        <path
          d="M0 -30C-9.5 -30 -17 -22.5 -17 -13C-17 -3 0 2 0 2C0 2 17 -3 17 -13C17 -22.5 9.5 -30 0 -30Z"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="0" cy="-13" r="5.5" fill="#7F1D1D" />
      </g>

      <rect x="172" y="190" width="144" height="34" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="244" y="205" fill="#7F1D1D" fontSize="10" fontWeight="800" textAnchor="middle">
        Setaweet Movement
      </text>
      <text x="244" y="218" fill="#5C524B" fontSize="8.8" fontWeight="600" textAnchor="middle">
        Comet Building, 3rd Floor
      </text>
    </svg>
  )
}

function CenterOfConcernSchematicMap() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full select-none"
      role="img"
      aria-label="Center of Concern (CoC) schematic location in Hawassa"
    >
      <rect width="420" height="260" fill="#ECEAE3" />

      <rect x="18" y="16" width="134" height="84" rx="8" fill="#DFDDD4" />
      <rect x="196" y="16" width="148" height="84" rx="8" fill="#EFE8D2" />
      <rect x="18" y="146" width="134" height="94" rx="8" fill="#CFE8CB" />
      <rect x="196" y="146" width="154" height="94" rx="8" fill="#F4D7D0" />

      <path d="M-8 122H428" stroke="#A4B7C9" strokeWidth="18" />
      <path d="M174 -8V268" stroke="#FFFFFF" strokeWidth="14" />

      <rect x="24" y="24" width="120" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="84" y="38" fill="#373430" fontSize="9.8" fontWeight="700" textAnchor="middle">
        Hawassa • Sidama
      </text>

      <path
        d="M174 122H254V174"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M174 122H254V174"
        fill="none"
        stroke="#DBEAFE"
        strokeWidth="2.2"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="174" cy="122" r="6.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />

      <g transform="translate(254 176)">
        <ellipse cx="0" cy="4" rx="11" ry="5" fill="#B91C1C" fillOpacity="0.25" />
        <path
          d="M0 -30C-9.5 -30 -17 -22.5 -17 -13C-17 -3 0 2 0 2C0 2 17 -3 17 -13C17 -22.5 9.5 -30 0 -30Z"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="0" cy="-13" r="5.5" fill="#7F1D1D" />
      </g>

      <rect x="184" y="190" width="156" height="34" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="262" y="205" fill="#7F1D1D" fontSize="10" fontWeight="800" textAnchor="middle">
        Center of Concern (CoC)
      </text>
      <text x="262" y="218" fill="#5C524B" fontSize="8.6" fontWeight="600" textAnchor="middle">
        Hawassa HQ • Addis Liaison
      </text>
    </svg>
  )
}

function MumsForMumsSchematicMap() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full select-none"
      role="img"
      aria-label="Mums for Mums schematic location in Mekelle, Tigray"
    >
      <rect width="420" height="260" fill="#ECEAE3" />

      <path d="M16 14H152L134 94H16Z" fill="#DFDDD4" />
      <path d="M190 14H350L334 94H172Z" fill="#EFE8D2" />
      <path d="M16 144H136L116 244H16Z" fill="#DFDDD4" />
      <path d="M174 144H344L324 244H154Z" fill="#F4D7D0" />

      <path d="M-8 118H428" stroke="#A4B7C9" strokeWidth="18" />
      <path d="M162 -8L130 268" stroke="#FFFFFF" strokeWidth="14" />

      <rect x="24" y="24" width="112" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="80" y="38" fill="#373430" fontSize="9.8" fontWeight="700" textAnchor="middle">
        Mekelle • Tigray
      </text>

      <path
        d="M148 118H246V174"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M148 118H246V174"
        fill="none"
        stroke="#DBEAFE"
        strokeWidth="2.2"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="148" cy="118" r="6.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />

      <g transform="translate(246 176)">
        <ellipse cx="0" cy="4" rx="11" ry="5" fill="#B91C1C" fillOpacity="0.25" />
        <path
          d="M0 -30C-9.5 -30 -17 -22.5 -17 -13C-17 -3 0 2 0 2C0 2 17 -3 17 -13C17 -22.5 9.5 -30 0 -30Z"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="0" cy="-13" r="5.5" fill="#7F1D1D" />
      </g>

      <rect x="184" y="190" width="136" height="32" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
      <text x="252" y="205" fill="#7F1D1D" fontSize="10" fontWeight="800" textAnchor="middle">
        Mums for Mums
      </text>
      <text x="252" y="217" fill="#5C524B" fontSize="8.8" fontWeight="600" textAnchor="middle">
        Mekelle, Tigray
      </text>
    </svg>
  )
}

function SchematicMap({ variant }) {
  switch (variant) {
    case 'gandhi':
      return <GandhiSchematicMap />
    case 'ewla':
      return <EwlaSchematicMap />
    case 'newa':
      return <NewaSchematicMap />
    case 'setaweet':
      return <SetaweetSchematicMap />
    case 'coc':
      return <CenterOfConcernSchematicMap />
    case 'mums':
      return <MumsForMumsSchematicMap />
    default:
      return null
  }
}

/**
 * Inline Demo Route Preview card shown directly after contact information
 * for eligible non-shelter services (no live GPS, no external map tiles).
 */
export function DemoRoutePreviewCard({ preview }) {
  const { language, t } = useLanguage()
  const [open, setOpen] = useState(true)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [panMode, setPanMode] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef(null)

  if (!preview) return null

  const title = localize(preview.title, language)
  const subtitle = localize(preview.subtitle, language)

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between gap-2 min-h-11 px-4 py-2.5 rounded-2xl bg-[#FDF7F2] border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F] hover:border-[#E85D04] active:scale-[0.99] transition-all text-left"
      >
        <span className="flex items-center gap-2 min-w-0">
          <Navigation
            className="w-4 h-4 text-[#E85D04] shrink-0"
            aria-hidden="true"
          />
          <span className="truncate">{t('route_preview_show').text}</span>
        </span>
        <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-amber-100 text-amber-900 border border-amber-300 shrink-0">
          {t('status_demo').text}
        </span>
      </button>
    )
  }

  function handleZoomIn() {
    setZoom((z) => clamp(Number((z + ZOOM_STEP).toFixed(2)), MIN_ZOOM, MAX_ZOOM))
  }

  function handleZoomOut() {
    setZoom((z) => {
      const next = clamp(Number((z - ZOOM_STEP).toFixed(2)), MIN_ZOOM, MAX_ZOOM)
      if (next <= 1) {
        setPan((current) => ({
          x: clamp(current.x, -30, 30),
          y: clamp(current.y, -30, 30),
        }))
      }
      return next
    })
  }

  function handleReset() {
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setPanMode(false)
    setIsDragging(false)
  }

  function handleDoubleClick() {
    setZoom((z) => (z >= MAX_ZOOM ? 1 : clamp(Number((z + 0.5).toFixed(2)), MIN_ZOOM, MAX_ZOOM)))
  }

  function handlePointerDown(event) {
    if (event.target.closest('button')) return
    event.currentTarget.setPointerCapture?.(event.pointerId)
    setIsDragging(true)
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: pan.x,
      originY: pan.y,
    }
  }

  function handlePointerMove(event) {
    if (!dragRef.current) return
    const dx = event.clientX - dragRef.current.startX
    const dy = event.clientY - dragRef.current.startY
    const limit = Math.max(45, 85 * zoom)
    setPan({
      x: clamp(dragRef.current.originX + dx, -limit, limit),
      y: clamp(dragRef.current.originY + dy, -limit, limit),
    })
  }

  function handlePointerUp() {
    dragRef.current = null
    setIsDragging(false)
  }

  function handleKeyDown(event) {
    const step = 18
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setPan((p) => ({ ...p, x: clamp(p.x + step, -120, 120) }))
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setPan((p) => ({ ...p, x: clamp(p.x - step, -120, 120) }))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setPan((p) => ({ ...p, y: clamp(p.y + step, -120, 120) }))
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setPan((p) => ({ ...p, y: clamp(p.y - step, -120, 120) }))
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault()
      handleZoomIn()
    } else if (event.key === '-') {
      event.preventDefault()
      handleZoomOut()
    }
  }

  return (
    <section
      className="rounded-3xl bg-[#FDF7F2] border border-[#F3DFD1] shadow-sm overflow-hidden"
      aria-label={title.text}
      lang={language === 'am' ? 'am' : undefined}
    >
      {/* Header */}
      <div className="px-5 pt-4 pb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[17px] font-extrabold text-[#1F1F1F] leading-snug break-words">
            {title.text}
          </h2>
          <p className="text-xs text-[#5C524B] mt-1 leading-snug break-words">
            {subtitle.text}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t('close').text}
          className="w-11 h-11 rounded-full bg-[#D9541E] hover:bg-[#C24716] text-white flex items-center justify-center shrink-0 shadow-xs active:scale-95 transition-transform"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Interactive Schematic Map Viewport */}
      <div className="px-4 pb-3 space-y-2.5">
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onDoubleClick={handleDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative h-56 rounded-2xl overflow-hidden border border-[#E5D4C6] bg-[#ECEAE3] touch-none focus:outline-none focus:ring-2 focus:ring-[#E85D04]/40 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            className={`w-full h-full origin-center ${
              isDragging ? 'transition-none' : 'transition-transform duration-150 ease-out'
            }`}
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            <SchematicMap variant={preview.variant} />
          </div>

          {/* Live zoom indicator */}
          <span
            className="absolute left-2.5 bottom-2.5 px-2 py-0.5 rounded-lg bg-[#FDF2E9]/95 border border-[#E5C9B3] text-[10px] font-bold text-[#5C524B] pointer-events-none"
            aria-live="polite"
          >
            {Math.round(zoom * 100)}%
          </span>

          {/* Map Controls */}
          <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= MAX_ZOOM}
              aria-label={t('route_preview_zoom_in').text}
              className="w-10 h-10 rounded-xl bg-[#FDF2E9]/95 border border-[#E5C9B3] text-[#1F1F1F] flex items-center justify-center shadow-xs disabled:opacity-40 active:scale-95"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= MIN_ZOOM}
              aria-label={t('route_preview_zoom_out').text}
              className="w-10 h-10 rounded-xl bg-[#FDF2E9]/95 border border-[#E5C9B3] text-[#1F1F1F] flex items-center justify-center shadow-xs disabled:opacity-40 active:scale-95"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label={t('route_preview_reset').text}
              className="w-10 h-10 rounded-xl bg-[#FDF2E9]/95 border border-[#E5C9B3] text-[#1F1F1F] flex items-center justify-center shadow-xs active:scale-95"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPanMode((p) => !p)}
              aria-pressed={panMode}
              aria-label={t('route_preview_pan').text}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shadow-xs active:scale-95 ${
                panMode
                  ? 'bg-[#E85D04] border-[#E85D04] text-white'
                  : 'bg-[#FDF2E9]/95 border-[#E5C9B3] text-[#1F1F1F]'
              }`}
            >
              <Hand className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {preview.mapUrl ? (
          <a
            href={preview.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-xl bg-white border border-[#E5C9B3] text-xs font-bold text-[#9A3412] hover:border-[#E85D04] hover:bg-[#FFF9F4] active:scale-[0.99] transition-all"
          >
            <span>{t('open_in_google_maps').text}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        ) : null}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 bg-[#FDECE0] border-t border-[#F3DFD1] flex items-center justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <span className="block text-[10px] font-extrabold uppercase tracking-wide text-[#9A3412]">
            {t('route_preview_concept_badge').text}
          </span>
          <span className="block text-xs font-medium text-[#5C524B]">
            {t('route_preview_footer').text}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="min-h-11 px-5 rounded-xl bg-[#1F1F1F] text-white text-xs font-bold active:scale-95 transition-transform shrink-0"
        >
          {t('route_preview_done').text}
        </button>
      </div>
    </section>
  )
}
