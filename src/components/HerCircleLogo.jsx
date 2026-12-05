import logoPng from '../../assets/logo/photo_2026-12-05_10-03-30.png'

/** Brand mark from assets/logo PNG. */
export function HerCircleLogo({ size = 38 }) {
  return (
    <span
      className="inline-flex items-center justify-center shrink-0 overflow-hidden rounded-full bg-[#FDF7F2]"
      style={{ width: size, height: size }}
    >
      <img
        src={logoPng}
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain"
        decoding="async"
        draggable={false}
      />
    </span>
  )
}
