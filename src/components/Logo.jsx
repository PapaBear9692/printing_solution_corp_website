export function Logo({ className = '', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 180 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SPSL Logo"
    >
      <text
        x="0"
        y="30"
        fill={color}
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
        fontSize="28"
        fontWeight="700"
        letterSpacing="-0.02em"
      >
        SPSL
      </text>
      <rect x="70" y="8" width="3" height="24" rx="1.5" fill={color} opacity="0.3" />
      <text
        x="82"
        y="19"
        fill={color}
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
        fontSize="9"
        fontWeight="500"
        letterSpacing="0.05em"
      >
        SMART PRINTING
      </text>
      <text
        x="82"
        y="32"
        fill={color}
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
        fontSize="9"
        fontWeight="500"
        letterSpacing="0.05em"
      >
        SOLUTION LTD.
      </text>
    </svg>
  )
}
