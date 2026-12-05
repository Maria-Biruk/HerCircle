/**
 * Responsive PWA shell:
 * - Mobile (<640px): full-bleed app, no device chrome
 * - Tablet/PC (sm+): centered phone preview on dark backdrop
 */
export function PhoneFrame({ children }) {
  return (
    <div className="fixed inset-0 z-0 w-full bg-[#FDF7F2] sm:bg-[#241E1B] sm:py-5 sm:px-4 flex items-stretch sm:items-center justify-center overflow-hidden selection:bg-[#E85D04] selection:text-white">
      <div className="relative flex flex-col min-w-0 overflow-hidden w-full h-full max-w-full sm:max-w-[420px] sm:h-[min(844px,calc(100dvh-2.5rem))] sm:rounded-[46px] sm:border-[10px] sm:border-[#141110] sm:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)] bg-[#FDF7F2] text-[#1F1F1F]">
        {children}
      </div>
    </div>
  )
}
