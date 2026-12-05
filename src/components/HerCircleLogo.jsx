/** Protective-network emblem from the design prototype (self-contained SVG). */
export function HerCircleLogo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M60 8C31.28 8 8 31.28 8 60C8 74.5 13.9 87.6 23.5 97.1"
        stroke="#E85D04"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M60 16C84.3 16 104 35.7 104 60C104 84.3 84.3 104 60 104C45.2 104 32.1 96.7 24.1 85.5"
        stroke="#1F1F1F"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M99 25C108.5 34.8 114 48.2 114 63C114 91.7 90.7 115 62 115"
        stroke="#E85D04"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="60" cy="24" r="4.5" fill="#E85D04" />
      <circle cx="33" cy="40" r="4" fill="#1F1F1F" />
      <circle cx="87" cy="40" r="4" fill="#1F1F1F" />
      <circle cx="28" cy="66" r="4" fill="#E85D04" />
      <circle cx="92" cy="66" r="4" fill="#E85D04" />
      <path
        d="M33 40L60 24L87 40M33 40L28 66M87 40L92 66"
        stroke="#1F1F1F"
        strokeWidth="2.2"
        strokeDasharray="3 2"
      />
      <circle
        cx="60"
        cy="43"
        r="6.5"
        stroke="#E85D04"
        strokeWidth="2.8"
        fill="#FDF7F2"
      />
      <path
        d="M47 68C47 59.5 52.8 54 60 54C67.2 54 73 59.5 73 68"
        stroke="#1F1F1F"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M60 72L73 77.5V87.5C73 95.8 67.4 102.8 60 105.5C52.6 102.8 47 95.8 47 87.5V77.5L60 72Z"
        fill="#E85D04"
        stroke="#1F1F1F"
        strokeWidth="2.2"
      />
      <path
        d="M55.5 88.5L58.5 91.5L65 85"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
