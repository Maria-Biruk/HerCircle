/**
 * Responsive PWA shell:
 * - Phone (<640px): full-bleed app
 * - Tablet (640–1023px): centered phone preview
 * - Laptop (1024px+): full window, content column, no device chrome
 */
export function PhoneFrame({ children }) {
  return (
    <div className="fixed inset-0 z-0 w-full bg-[#FDF7F2] sm:bg-[#241E1B] lg:bg-[#FDF7F2] sm:py-5 sm:px-4 lg:p-0 flex items-stretch sm:items-center lg:items-stretch justify-center overflow-hidden selection:bg-[#E85D04] selection:text-white">
      <div className="relative flex flex-col min-w-0 overflow-hidden w-full h-full max-w-full sm:max-w-[420px] sm:h-[min(844px,calc(100dvh-2.5rem))] sm:rounded-[46px] sm:border-[10px] sm:border-[#141110] sm:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)] lg:max-w-6xl lg:h-full lg:rounded-none lg:border-0 lg:shadow-none bg-[#FDF7F2] text-[#1F1F1F]">
        {children}
      </div>
    </div>
  )
}
