'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Award, MapPin, Headphones, Layers, ArrowRight } from 'lucide-react'

const valueProps = [
  {
    icon: Award,
    headline: 'Authorised. Certified. Official.',
    body: 'SPSL is the authorised distributor and solutions partner for 12 of the world\'s most respected printing technology brands in Bangladesh — including Ricoh, HP, Zebra, Canon, and Honeywell. Every product we sell is 100% genuine, fully warranted, and backed by the original manufacturer.',
    supporting: '12 Authorised Brand Partnerships',
    cta: { label: 'View Our Brand Partners', href: '/brands' },
  },
  {
    icon: MapPin,
    headline: 'Always Near. Always Ready.',
    body: 'With 9 branch offices spanning Dhaka, Chattagram, Gazipur, Savar, Cumilla, Bogura, Jashore, Rangpur, and Rajshahi, SPSL delivers sales, installation, and after-sales support wherever your business operates in Bangladesh.',
    supporting: '9 Branches Across Bangladesh',
    cta: { label: 'Find Your Nearest Branch', href: '/branches' },
  },
  {
    icon: Headphones,
    headline: 'Expert Support. Every Time.',
    body: 'Our team of certified printing technology engineers provides same-day and next-business-day on-site support, remote diagnostics, preventive maintenance contracts, and rapid spare parts supply.',
    supporting: 'Certified Engineers | Rapid Response | Nationwide Coverage',
    cta: { label: 'Explore Technical Support', href: '/services/technical-support' },
  },
  {
    icon: Layers,
    headline: 'One Partner. Complete Solutions.',
    body: 'From initial needs assessment and product selection through supply, installation, user training, and long-term managed print services, SPSL is your single accountable partner for the entire lifecycle of your printing infrastructure.',
    supporting: 'Supply | Install | Maintain | Train | Manage',
    cta: { label: 'Discover Our Services', href: '/services' },
  },
]

export function ValuePropositions() {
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
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-16 md:py-24 bg-background" aria-label="Value propositions">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why Bangladesh&apos;s Leading Organisations Choose SPSL
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Four reasons over 1,000 clients trust us with their printing infrastructure.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, i) => (
            <div
              key={prop.headline}
              className={`group rounded-xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-secondary/30 ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(i + 1) * 150}ms` }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 mb-5">
                <prop.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{prop.headline}</h3>
              <p className="text-sm text-text-muted leading-relaxed mb-4">{prop.body}</p>
              <p className="text-xs font-medium text-secondary mb-4">{prop.supporting}</p>
              <Link
                href={prop.cta.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary transition-colors group/link"
              >
                {prop.cta.label}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
