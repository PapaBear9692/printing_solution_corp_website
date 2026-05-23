export function PageHero({ title, accentWord, subtitle, children }) {
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title
    }
    const parts = title.split(accentWord)
    return (
      <>
        {parts[0]}
        <span style={{ color: 'var(--accent)' }}>{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    )
  }

  return (
    <section
      className="relative isolate overflow-hidden"
      style={{ backgroundColor: 'var(--primary)' }}
      aria-label="Page hero"
    >
      {/* Subtle halftone pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="hero-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-dots)" />
        </svg>
      </div>

      <div className="container relative z-10 py-24 md:py-36 lg:py-44">
        {children && <div className="mb-6">{children}</div>}

        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white animate-fade-in-up">
            {renderTitle()}
          </h1>

          {subtitle && (
            <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed animate-fade-in-up delay-100">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
