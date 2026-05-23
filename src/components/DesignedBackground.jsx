export function DesignedBackground() {
  return (
    <div
      className="fixed inset-0 -z-10"
      style={{ backgroundColor: 'var(--primary)' }}
      aria-hidden="true"
    >
      {/* Halftone dot pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
        <svg
          className="absolute top-0 right-0 w-full h-full"
          viewBox="0 0 400 400"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="halftone-bg"
              x="0"
              y="0"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="6" cy="6" r="2" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#halftone-bg)" />
        </svg>
      </div>

      {/* Registration mark decorations */}
      <div className="absolute top-8 left-8 pointer-events-none opacity-10">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" stroke="white" strokeWidth="1.5" />
          <text x="16" y="21" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
            R
          </text>
        </svg>
      </div>
      <div className="absolute bottom-16 right-12 pointer-events-none opacity-10">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M4 12h16M12 4v16" stroke="white" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Abstract printer/technology illustration (large, faded) */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[450px] pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full" viewBox="0 0 400 300" fill="none">
          <rect x="60" y="40" width="280" height="220" rx="16" fill="white" fillOpacity="0.06" />
          <rect x="80" y="60" width="240" height="160" rx="12" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
          <rect x="110" y="100" width="180" height="80" rx="8" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
          <rect x="125" y="115" width="80" height="50" rx="4" stroke="white" strokeOpacity="0.15" strokeWidth="1" fill="none" />
          <rect x="220" y="120" width="55" height="40" rx="2" stroke="white" strokeOpacity="0.25" strokeWidth="1" fill="none" />
          <line x1="230" y1="130" x2="265" y2="130" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="230" y1="138" x2="260" y2="138" stroke="white" strokeOpacity="0.15" strokeWidth="1" />
          <line x1="230" y1="146" x2="255" y2="146" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
          <circle cx="155" cy="140" r="12" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
          <circle cx="155" cy="140" r="4" fill="white" fillOpacity="0.4" />
          <rect x="110" y="200" width="60" height="20" rx="2" stroke="white" strokeOpacity="0.25" strokeWidth="1" fill="none" />
          <line x1="118" y1="205" x2="118" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="2" />
          <line x1="125" y1="205" x2="125" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="132" y1="205" x2="132" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="3" />
          <line x1="140" y1="205" x2="140" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="148" y1="205" x2="148" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="2" />
          <line x1="156" y1="205" x2="156" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="290" cy="150" r="30" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
          <circle cx="290" cy="150" r="20" stroke="white" strokeOpacity="0.15" strokeWidth="1" fill="none" />
          <path d="M260 150 Q290 120 320 150" stroke="white" strokeOpacity="0.2" strokeWidth="1" fill="none" />
          <circle cx="50" cy="80" r="3" fill="white" fillOpacity="0.2" />
          <circle cx="350" cy="100" r="2.5" fill="white" fillOpacity="0.15" />
          <circle cx="45" cy="220" r="2" fill="white" fillOpacity="0.12" />
          <circle cx="360" cy="240" r="3.5" fill="white" fillOpacity="0.15" />
          <circle cx="320" cy="80" r="6" fill="var(--accent)" fillOpacity="0.3" />
        </svg>
      </div>
    </div>
  )
}
