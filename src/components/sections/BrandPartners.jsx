'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'

const fallbackBrands = [
  { name: 'Ricoh', country: 'Japan' },
  { name: 'HP', country: 'USA' },
  { name: 'Zebra', country: 'USA' },
  { name: 'Canon', country: 'Japan' },
  { name: 'Honeywell', country: 'USA' },
  { name: 'Duplo', country: 'Japan' },
  { name: 'AGFA', country: 'Belgium' },
  { name: 'Cron', country: 'China' },
  { name: 'Scodix', country: 'Israel' },
  { name: 'Roland DG', country: 'Japan' },
  { name: 'TSC', country: 'Taiwan' },
  { name: 'Gainscha', country: 'China' },
]

export function BrandPartners({ partners }) {
  const brands = partners?.length ? partners : fallbackBrands
  const [inView, setInView] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const doubledBrands = [...brands, ...brands]

  return (
    <section ref={ref} className="py-12 md:py-16 bg-background border-y border-surface-border" aria-label="Brand partners">
      <div className="container mb-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Our Trusted Brand Partners
          </h2>
          <p className="mt-3 text-text-muted">
            Authorised distributor and solutions partner for 12 world-leading printing technology brands in Bangladesh.
          </p>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="relative overflow-hidden group">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          {doubledBrands.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex-shrink-0 mx-8 flex flex-col items-center justify-center h-20"
            >
              <span className="text-xl font-bold text-foreground/70 whitespace-nowrap hover:text-primary transition-colors cursor-default">
                {brand.name}
              </span>
              <span className="text-xs text-text-muted mt-0.5">{brand.country}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="container mt-8 text-center">
        <Link
          href="/brands"
          className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary transition-colors group/link"
        >
          Meet Our Brand Partners
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
        </Link>
      </div>
    </section>
  )
}
