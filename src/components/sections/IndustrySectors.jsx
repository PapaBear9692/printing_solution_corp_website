'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Landmark,
  Factory,
  ShoppingCart,
  GraduationCap,
  HeartPulse,
  Building2,
  Truck,
  Paintbrush,
} from 'lucide-react'

const industries = [
  {
    name: 'Banking & Financial Services',
    challenge: 'High-volume secure document printing, customer statement production, and compliance-driven record management demand fail-safe reliability.',
    why: 'Production-grade MFPs, secure print release, document management, and MPS contracts built for Bangladesh\'s banking sector.',
    href: '/industries/banking',
    icon: Landmark,
  },
  {
    name: 'Manufacturing & Industrial',
    challenge: 'Barcode labelling, asset tracking, inventory management, and production documentation require rugged, always-on printing infrastructure.',
    why: 'Zebra and Honeywell barcode printers, industrial label solutions, and MPS programmes that keep production lines running.',
    href: '/industries/manufacturing',
    icon: Factory,
  },
  {
    name: 'Retail & FMCG',
    challenge: 'Price labelling, shelf tags, loyalty card printing, and supply chain barcoding at scale demand speed, accuracy, and cost control.',
    why: 'Fast, reliable TSC and Zebra label printers, receipt printers, and wide-format POS display solutions for Bangladesh\'s retail leaders.',
    href: '/industries/retail-fmcg',
    icon: ShoppingCart,
  },
  {
    name: 'Education',
    challenge: 'Universities, schools, and training institutes require affordable, high-volume document printing for examinations, certificates, and daily administration.',
    why: 'Cost-per-page MPS programmes, reliable MFPs, and digital document workflows that reduce print costs while improving campus efficiency.',
    href: '/industries/education',
    icon: GraduationCap,
  },
  {
    name: 'Healthcare',
    challenge: 'Patient record printing, pharmaceutical labelling, clinical reporting, and medical imaging documentation demand precision, security, and uptime.',
    why: 'Reliable, hygienic MFPs, specialised label solutions for pharmaceutical applications, and service contracts with priority response times.',
    href: '/industries/healthcare',
    icon: HeartPulse,
  },
  {
    name: 'Government & Public Sector',
    challenge: 'High-volume document production, secure data handling, inter-departmental workflows, and budget accountability define government printing requirements.',
    why: 'Scalable MPS contracts, production-grade printing for government forms and publications, and transparent cost reporting for public accountability.',
    href: '/industries/government',
    icon: Building2,
  },
  {
    name: 'Logistics & Supply Chain',
    challenge: 'Shipping labels, waybills, cargo manifests, and warehouse barcoding must be printed accurately and rapidly to keep goods moving on time.',
    why: 'Zebra and Honeywell mobile barcode printers, high-speed label applicators, and ruggedised solutions built for Bangladesh\'s growing logistics sector.',
    href: '/industries/logistics',
    icon: Truck,
  },
  {
    name: 'Advertising & Creative',
    challenge: 'Advertising agencies and sign shops demand wide-format printers that deliver vibrant, accurate colour reproduction for client campaigns and retail displays.',
    why: 'Roland wide-format printers, Scodix UV coating solutions, and Duplo finishing equipment — enabling Bangladesh\'s creative industry to produce world-class print output.',
    href: '/industries/advertising',
    icon: Paintbrush,
  },
]

export function IndustrySectors() {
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

  return (
    <section ref={ref} className="py-16 md:py-24 bg-background" aria-label="Industry sectors">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Solutions for Every Industry
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Every industry has unique document and print challenges. SPSL brings deep sector expertise and purpose-matched technology solutions to Bangladesh&apos;s most demanding organisations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, i) => (
            <div
              key={industry.name}
              className={`group rounded-xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <industry.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2">{industry.name}</h3>
              <p className="text-sm text-text-muted leading-relaxed mb-3">{industry.challenge}</p>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">{industry.why}</p>
              <Link
                href={industry.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary transition-colors group/link"
              >
                Learn More
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA band */}
        <div className="mt-12 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-3">
              Don&apos;t see your industry? Contact our experts.
            </h3>
            <p className="text-white/70 max-w-2xl mx-auto mb-6">
              SPSL works with organisations across all sectors. Whatever your printing challenge, our specialist team will design a solution that fits your operations and your budget.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl bg-white text-primary hover:bg-white/90 transition-all"
              >
                Talk to a Specialist
              </Link>
              <Link
                href="/industries"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border border-white/30 text-white hover:bg-white/10 transition-all"
              >
                Explore All Industries
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
