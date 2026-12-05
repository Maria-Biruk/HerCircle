/**
 * Full-bleed on mobile; centered phone bezel on sm+.
 */
export function PhoneFrame({ children }) {
  return (
    <div className="h-dvh min-h-dvh w-full bg-[#FDF7F2] sm:bg-[#241E1B] sm:py-5 sm:px-4 flex items-center justify-center overflow-hidden selection:bg-[#E85D04] selection:text-white">
      <div className="relative w-full max-w-full sm:max-w-[420px] h-dvh sm:h-[min(844px,calc(100dvh-2.5rem))] bg-[#FDF7F2] text-[#1F1F1F] sm:rounded-[46px] sm:border-[10px] sm:border-[#141110] sm:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden min-w-0">
        {children}
      </div>
    </div>
  )
}
