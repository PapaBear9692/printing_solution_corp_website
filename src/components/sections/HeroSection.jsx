'use client'

import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'
import { ArrowRight, Calendar, MapPin, Handshake, Package, Award } from 'lucide-react'

const trustBadges = [
  { icon: Award, value: '12', label: 'Years in Bangladesh' },
  { icon: MapPin, value: '9', label: 'Branches Nationwide' },
  { icon: Handshake, value: '12', label: 'Brand Partners' },
  { icon: Package, value: '93+', label: 'Products Available' },
]

const rotatingTexts = [
  'Smarter Printing. Lower Costs. Better Results.',
  'From Office MFPs to Production Presses — We Cover It All.',
  'Authorised Partner for 12 World-Leading Brands.',
  'Managed Print Services That Pay for Themselves.',
]

export function HeroSection() {
  const [rotatingIndex, setRotatingIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setRotatingIndex((prev) => (prev + 1) % rotatingTexts.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden"
      aria-label="Hero"
    >
      <div className="container relative z-10 py-16 md:py-24 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
                Transform Your Workspace into a{' '}
                <span style={{ color: 'var(--accent)' }}>Digital Powerhouse</span>
              </h1>
            </div>

            <p className="text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">
              Bangladesh&apos;s most trusted printing technology partner — delivering intelligent
              office printing, production press, wide-format, and barcode solutions backed by 12
              years of expertise and a nationwide network of 9 branches.
            </p>

            {/* Rotating text */}
            <div className="h-8 overflow-hidden">
              <p
                key={rotatingIndex}
                className="text-sm md:text-base font-medium text-secondary animate-fade-in"
                style={{ color: 'var(--secondary)' }}
              >
                {rotatingTexts[rotatingIndex]}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                style={{ backgroundColor: 'var(--secondary)', color: '#ffffff' }}
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-white border border-white/20 hover:bg-white/10"
              >
                <Calendar className="h-4 w-4" />
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Right - Visual placeholder */}
          <div className={`hidden lg:flex justify-center transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="relative w-full max-w-md">
              {/* Abstract printer/technology illustration using SVG */}
              <svg className="w-full h-auto" viewBox="0 0 400 300" fill="none">
                <rect x="60" y="40" width="280" height="220" rx="16" fill="white" fillOpacity="0.06" />
                <rect x="80" y="60" width="240" height="160" rx="12" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
                {/* Printer body */}
                <rect x="110" y="100" width="180" height="80" rx="8" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
                <rect x="125" y="115" width="80" height="50" rx="4" stroke="white" strokeOpacity="0.15" strokeWidth="1" fill="none" />
                {/* Paper output */}
                <rect x="220" y="120" width="55" height="40" rx="2" stroke="white" strokeOpacity="0.25" strokeWidth="1" fill="none" />
                <line x1="230" y1="130" x2="265" y2="130" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
                <line x1="230" y1="138" x2="260" y2="138" stroke="white" strokeOpacity="0.15" strokeWidth="1" />
                <line x1="230" y1="146" x2="255" y2="146" stroke="white" strokeOpacity="0.1" strokeWidth="1" />
                {/* Control panel */}
                <circle cx="155" cy="140" r="12" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
                <circle cx="155" cy="140" r="4" fill="white" fillOpacity="0.4" />
                {/* Barcode element */}
                <rect x="110" y="200" width="60" height="20" rx="2" stroke="white" strokeOpacity="0.25" strokeWidth="1" fill="none" />
                <line x1="118" y1="205" x2="118" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="2" />
                <line x1="125" y1="205" x2="125" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="1" />
                <line x1="132" y1="205" x2="132" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="3" />
                <line x1="140" y1="205" x2="140" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="1" />
                <line x1="148" y1="205" x2="148" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="2" />
                <line x1="156" y1="205" x2="156" y2="215" stroke="white" strokeOpacity="0.4" strokeWidth="1" />
                {/* Wide format roll */}
                <circle cx="290" cy="150" r="30" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
                <circle cx="290" cy="150" r="20" stroke="white" strokeOpacity="0.15" strokeWidth="1" fill="none" />
                <path d="M260 150 Q290 120 320 150" stroke="white" strokeOpacity="0.2" strokeWidth="1" fill="none" />
                {/* Floating dots */}
                <circle cx="50" cy="80" r="3" fill="white" fillOpacity="0.2" />
                <circle cx="350" cy="100" r="2.5" fill="white" fillOpacity="0.15" />
                <circle cx="45" cy="220" r="2" fill="white" fillOpacity="0.12" />
                <circle cx="360" cy="240" r="3.5" fill="white" fillOpacity="0.15" />
                {/* Accent highlight */}
                <circle cx="320" cy="80" r="6" fill="var(--accent)" fillOpacity="0.3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Trust badges strip */}
        <div className={`mt-16 pt-8 border-t border-white/10 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <badge.icon className="h-5 w-5 text-white/80" />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">{badge.value}</div>
                  <div className="text-xs text-white/60">{badge.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
