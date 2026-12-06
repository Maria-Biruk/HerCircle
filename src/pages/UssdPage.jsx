import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Delete, EllipsisVertical, PhoneCall } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useJsonData } from '../hooks/useJsonData.js'
import { localize } from '../utils/localize.js'

const USSD_CODE = '*123#'

const DIAL_KEYS = [
  { key: '1', letters: '' },
  { key: '2', letters: 'ABC' },
  { key: '3', letters: 'DEF' },
  { key: '4', letters: 'GHI' },
  { key: '5', letters: 'JKL' },
  { key: '6', letters: 'MNO' },
  { key: '7', letters: 'PQRS' },
  { key: '8', letters: 'TUV' },
  { key: '9', letters: 'WXYZ' },
  { key: '*', letters: '' },
  { key: '0', letters: '+' },
  { key: '#', letters: '' },
]

const MENUS = {
  EN: {
    MAIN: 'HER CIRCLE\n1. Know Your Rights\n2. Support Options\n3. Find Services (Hawassa)\n4. Language: አማርኛ\n5. Exit',
    RIGHTS:
      '1. What is GBV\n2. Time-sensitive care\n3. Legal rights\n0. Back',
    RIGHTS_1: 'What is GBV\nIt is never your fault.\n0. Back',
    RIGHTS_2:
      'Time-sensitive care\nSeek medical care as soon as you can (HIV PEP within 72 hours).\n0. Back',
    RIGHTS_3: 'Legal rights\nPlain-language rights information is in the app.\n0. Back',
    OPTIONS:
      '1. Medical\n2. Counseling and legal aid\n3. Shelter\n0. Back',
    OPTIONS_1: 'Medical\nYou can ask for medical care without a police report first.\n0. Back',
    OPTIONS_2:
      'Counseling and legal aid\nThese are separate kinds of help. This menu does not contact them.\n0. Back',
    OPTIONS_3: 'Shelter\nThe address is not shown here.\n0. Back',
    SERVICES: '1. One-Stop Center\n2. Shelter\n3. Legal aid\n0. Back',
    SERVICES_1: 'One-Stop Center',
    SERVICES_2: 'Shelter',
    SERVICES_3: 'Legal aid',
    EXIT: 'Session closed. Note: USSD codes may show in call logs.\n0. Restart',
    notListed: 'Name not listed yet.',
    addressHidden: 'Address is not shown.',
    back: '0. Back',
  },
  AM: {
    MAIN: 'HER CIRCLE\n1. መብትዎን ይወቁ\n2. የድጋፍ አማራጮች\n3. አገልግሎቶችን ይፈልጉ\n4. Language: English\n5. ውጣ',
    RIGHTS: '1. ፆታዊ ጥቃት ምንድን ነው?\n2. አፋጣኝ ሕክምና\n3. የሕግ መብት\n0. ተመለስ',
    RIGHTS_1: 'ፆታዊ ጥቃት\nጥቃት የእርስዎ ጥፋት አይደለም።\n0. ተመለስ',
    RIGHTS_2: 'አፋጣኝ ሕክምና\nበተቻለ ፍጥነት ሕክምና ያግኙ።\n0. ተመለስ',
    RIGHTS_3: 'የሕግ መብት\nመብቶች በመተግበሪያው በቀላል ቋንቋ አሉ።\n0. ተመለስ',
    OPTIONS: '1. ሕክምና\n2. ምክር እና የሕግ ድጋፍ\n3. መጠለያ\n0. ተመለስ',
    OPTIONS_1: 'ሕክምና\nየፖሊስ ሪፖርት ሳይኖር መጀመሪያ ሕክምና መጠየቅ ይቻላል።\n0. ተመለስ',
    OPTIONS_2: 'ምክር እና የሕግ ድጋፍ\nየተለያዩ አማራጮች ናቸው። ይህ ዝርዝር ሰውን አያነጋግርም።\n0. ተመለስ',
    OPTIONS_3: 'መጠለያ\nአድራሻው እዚህ አይታይም።\n0. ተመለስ',
    SERVICES: '1. አንድ መስኮት ማዕከል\n2. መጠለያ\n3. የሕግ እርዳታ\n0. ተመለስ',
    SERVICES_1: 'አንድ መስኮት ማዕከል',
    SERVICES_2: 'መጠለያ',
    SERVICES_3: 'የሕግ እርዳታ',
    EXIT: 'ክፍለ-ጊዜው ተዘግቷል። ማስታወሻ፦ የUSSD ኮዶች በጥሪ መዝገብ ሊታዩ ይችላሉ።\n0. እንደገና',
    notListed: 'ስም ገና አልተዘረዘረም።',
    addressHidden: 'አድራሻ አይታይም።',
    back: '0. ተመለስ',
  },
}

const LIST_NEXT = {
  RIGHTS: ['RIGHTS_1', 'RIGHTS_2', 'RIGHTS_3'],
  OPTIONS: ['OPTIONS_1', 'OPTIONS_2', 'OPTIONS_3'],
  SERVICES: ['SERVICES_1', 'SERVICES_2', 'SERVICES_3'],
}

const DETAIL_BACK = {
  RIGHTS_1: 'RIGHTS',
  RIGHTS_2: 'RIGHTS',
  RIGHTS_3: 'RIGHTS',
  OPTIONS_1: 'OPTIONS',
  OPTIONS_2: 'OPTIONS',
  OPTIONS_3: 'OPTIONS',
  SERVICES_1: 'SERVICES',
  SERVICES_2: 'SERVICES',
  SERVICES_3: 'SERVICES',
}

/** Published directory name only. Never a phone or an address. */
function serviceDetail(screen, services, ussdLang, loading) {
  const copy = MENUS[ussdLang]
  const lang = ussdLang === 'AM' ? 'am' : 'en'
  if (loading) return `${copy[screen]}\n…\n${copy.back}`

  const nameEn = {
    SERVICES_1: (service) =>
      service.city === 'Hawassa' && service.category === 'medical',
    SERVICES_2: (service) =>
      service.city === 'Hawassa' &&
      (service.type === 'shelter' || service.category === 'protection'),
    SERVICES_3: (service) => service.category === 'legal',
  }[screen]

  const found = Array.isArray(services)
    ? services.find((service) => service.is_published === true && nameEn(service))
    : null
  const name = found ? localize(found.name, lang).text.trim() : ''
  const extra = screen === 'SERVICES_2' ? `\n${copy.addressHidden}` : ''
  return `${copy[screen]}\n${name || copy.notListed}${extra}\n${copy.back}`
}

function screenText(screen, ussdLang, services, loading) {
  const copy = MENUS[ussdLang]
  if (screen.startsWith('SERVICES_')) {
    return serviceDetail(screen, services, ussdLang, loading)
  }
  return copy[screen] ?? copy.MAIN
}

function choiceFromLine(line, screen) {
  const match = /^(\d+)\.\s/.exec(line)
  if (!match) return null
  const choice = match[1]
  if (screen === 'MAIN') return /^[1-5]$/.test(choice) ? choice : null
  if (LIST_NEXT[screen]) return /^[0-3]$/.test(choice) ? choice : null
  return choice === '0' ? choice : null
}

/**
 * CONCEPT dialer, then a USSD dialog. State stays in memory and resets on reload.
 * The menu language is separate from the app language toggle.
 */
export function UssdPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language, t } = useLanguage()
  const { data, loading } = useJsonData('/data/services.json')
  const [dialed, setDialed] = useState('')
  const [dialNote, setDialNote] = useState('')
  const [phase, setPhase] = useState('dialer')
  const [popupOn, setPopupOn] = useState(false)
  const [screen, setScreen] = useState('MAIN')
  const [ussdLang, setUssdLang] = useState(language === 'am' ? 'AM' : 'EN')
  const [reply, setReply] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    document.querySelector('main')?.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (phase !== 'dialing') return undefined
    const id = window.setTimeout(() => setPhase('session'), 500)
    return () => window.clearTimeout(id)
  }, [phase])

  useEffect(() => {
    if (phase !== 'session') {
      setPopupOn(false)
      return undefined
    }
    const id = window.requestAnimationFrame(() => setPopupOn(true))
    return () => window.cancelAnimationFrame(id)
  }, [phase])

  useEffect(() => {
    if (phase === 'session') inputRef.current?.focus()
  }, [phase, screen])

  const contentLang = ussdLang === 'AM' ? 'am' : 'en'
  const body = screenText(
    screen,
    ussdLang,
    data?.services,
    loading,
  )
  const lines = body.split('\n')

  function goBack() {
    if (location.key === 'default') navigate('/more')
    else navigate(-1)
  }

  function pressKey(key) {
    setDialNote('')
    setDialed((current) => (current + key).slice(-16))
  }

  function backspace() {
    setDialNote('')
    setDialed((current) => current.slice(0, -1))
  }

  function call() {
    if (dialed !== USSD_CODE) {
      setDialNote(t('ussd_only_code').text)
      return
    }
    setDialNote('')
    setScreen('MAIN')
    setReply('')
    setPhase('dialing')
  }

  function cancel() {
    setPhase('dialer')
    setScreen('MAIN')
    setReply('')
    setDialed('')
    setDialNote('')
  }

  function applyChoice(raw) {
    const key = String(raw ?? '').trim()
    if (!/^[0-9]$/.test(key)) return
    setReply('')
    if (screen === 'MAIN') {
      if (key === '1') setScreen('RIGHTS')
      else if (key === '2') setScreen('OPTIONS')
      else if (key === '3') setScreen('SERVICES')
      else if (key === '4') {
        setUssdLang((current) => (current === 'EN' ? 'AM' : 'EN'))
      } else if (key === '5') setScreen('EXIT')
      return
    }
    const nextList = LIST_NEXT[screen]
    if (nextList) {
      if (key === '0') setScreen('MAIN')
      else if (key === '1' || key === '2' || key === '3') {
        setScreen(nextList[Number(key) - 1])
      }
      return
    }
    if (key === '0') setScreen(DETAIL_BACK[screen] ?? 'MAIN')
  }

  function choose(choice) {
    setReply(choice)
    applyChoice(choice)
  }

  return (
    <div className="space-y-4 fade-in">
      <button
        type="button"
        onClick={goBack}
        className="inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-xl bg-white border border-[#F3DFD1] text-xs font-bold text-[#1F1F1F]"
      >
        <ArrowLeft className="w-4 h-4 text-[#E85D04]" aria-hidden="true" />
        <span>{t('back').text}</span>
      </button>

      <div className="space-y-1">
        <h1 className="text-[22px] font-black text-[#1F1F1F]">
          {t('ussd_card_title').text}
        </h1>
        <p className="text-[13px] text-[#5C524B] leading-relaxed">
          {t('ussd_card_desc').text}
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#2A2A2A] to-[#1A1A1A] shadow-lg border border-white/5 min-h-[520px] lg:max-w-[400px] lg:mx-auto">
        {/* Number display */}
        <div className="px-4 pt-5 pb-3 flex items-center gap-2">
          <EllipsisVertical className="w-5 h-5 text-white/50 shrink-0" aria-hidden="true" />
          <input
            value={dialed}
            onChange={(event) => {
              const next = event.target.value.replace(/[^0-9*#]/g, '').slice(-16)
              setDialNote('')
              setDialed(next)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                call()
              }
            }}
            inputMode="tel"
            autoComplete="off"
            aria-label="Number"
            placeholder="*123#"
            className="flex-1 min-w-0 min-h-11 bg-transparent text-center text-[28px] font-extralight tracking-[0.15em] text-white outline-none! caret-white/60 cursor-text placeholder:text-white/20"
          />
          <button
            type="button"
            onClick={backspace}
            className="min-h-11 min-w-11 rounded-full text-white/50 flex items-center justify-center active:bg-white/10 transition-colors"
            aria-label="Delete"
          >
            <Delete className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mx-4 h-px bg-white/10" />

        {dialNote ? (
          <p className="px-4 pt-3 text-center text-xs text-amber-300/80">{dialNote}</p>
        ) : null}

        <div className="grid grid-cols-3 gap-y-0.5 px-5 pt-3" role="group" aria-label="Dialer">
          {DIAL_KEYS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => pressKey(item.key)}
              className="h-[60px] rounded-2xl text-white active:bg-white/10 transition-colors flex flex-col items-center justify-center"
              aria-label={`Key ${item.key}`}
            >
              <span className="text-[26px] font-extralight leading-none">{item.key}</span>
              <span className="text-[9px] tracking-[0.2em] text-white/35 mt-0.5 h-3">
                {item.letters}
              </span>
            </button>
          ))}
        </div>

        <div className="flex justify-center py-4">
          <button
            type="button"
            onClick={call}
            className="inline-flex items-center justify-center bg-green-600 hover:bg-green-500 rounded-full w-16 h-16 text-white active:scale-[0.95] transition-all shadow-lg shadow-green-900/30"
            aria-label={t('ussd_dial').text}
          >
            <PhoneCall className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {phase === 'dialing' ? (
          <div className="absolute inset-0 z-10 bg-black/50 flex items-center justify-center">
            <p className="text-white text-sm font-medium">{t('ussd_dialing').text}</p>
          </div>
        ) : null}

        {phase === 'session' ? (
          <div className="absolute inset-0 z-20 bg-black/50 backdrop-blur-[2px] flex items-center justify-center px-4">
            <div
              className={`w-full max-w-[320px] bg-[#2C2C2E] text-white rounded-[20px] shadow-2xl px-5 pt-5 pb-3 origin-center transition duration-300 ease-out ${
                popupOn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              role="dialog"
              aria-modal="true"
              aria-label="*123#"
            >
              <div
                className="text-[15px] leading-snug text-white"
                style={{
                  fontFamily:
                    "'Noto Sans Ethiopic', ui-sans-serif, system-ui, sans-serif",
                }}
                lang={contentLang}
                aria-live="polite"
              >
                {lines.map((line, index) => {
                  const choice = choiceFromLine(line, screen)
                  if (!choice) {
                    return (
                      <span key={`${index}-${line}`} className="block">
                        {line || ' '}
                      </span>
                    )
                  }
                  return (
                    <button
                      key={`${index}-${line}`}
                      type="button"
                      onClick={() => choose(choice)}
                      className="block w-full text-left text-white py-0.5 active:bg-white/10"
                    >
                      {line}
                    </button>
                  )
                })}
              </div>

              <form
                className="mt-3"
                onSubmit={(event) => {
                  event.preventDefault()
                  applyChoice(reply)
                }}
              >
                <label className="sr-only" htmlFor="ussd-reply">
                  {t('ussd_reply').text}
                </label>
                <input
                  id="ussd-reply"
                  ref={inputRef}
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  inputMode="numeric"
                  autoComplete="off"
                  className="w-full bg-transparent border-0 border-b-2 border-white px-0.5 py-1 text-base text-white outline-none! caret-white"
                />
                <div className="flex items-center justify-between pt-3 pb-1">
                  <button
                    type="button"
                    onClick={cancel}
                    className="min-h-11 px-4 text-base font-medium text-white"
                  >
                    {t('ussd_cancel').text}
                  </button>
                  <button
                    type="submit"
                    className="min-h-11 px-4 text-base font-medium text-white"
                  >
                    {t('ussd_send').text}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : null}
      </div>

      <aside className="bg-white rounded-2xl p-4 shadow-sm border border-[#F3DFD1]">
        <h2 className="text-sm font-bold text-[#1F1F1F]">
          {t('ussd_how_title').text}
        </h2>
        <p
          className="text-[13px] text-[#5C524B] leading-relaxed mt-1.5"
          lang={language === 'am' ? 'am' : undefined}
        >
          {t('ussd_how_body').text}
        </p>
      </aside>
    </div>
  )
}
