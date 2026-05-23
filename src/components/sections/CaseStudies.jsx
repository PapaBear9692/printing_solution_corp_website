'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, TrendingDown, Barcode, GraduationCap } from 'lucide-react'

const caseStudies = [
  {
    title: 'How a Leading Bangladeshi Bank Cut Print Costs by 32% with SPSL\'s Managed Print Services',
    industry: 'Banking & Financial Services',
    metric: '32% reduction',
    metricDetail: 'in annual print expenditure across 28 branches',
    summary: 'A major private commercial bank in Bangladesh was struggling with uncontrolled print costs, inconsistent device performance across 28 branches, and no visibility into departmental spending. SPSL deployed a comprehensive MPS programme — standardising the fleet on Ricoh MFPs, implementing PaperCut print management software, and establishing a single cost-per-page contract.',
    outcomes: ['32% cost reduction', '28 branches standardised', '99.2% uptime achieved'],
    href: '/case-studies/bank-managed-print-services',
    icon: TrendingDown,
    color: '#2563eb',
  },
  {
    title: 'Streamlining a Garment Exporter\'s Barcode Labelling Operations Across 5 Production Facilities',
    industry: 'Manufacturing & Industrial',
    metric: 'Zero labelling errors',
    metricDetail: 'over 18 months following SPSL\'s Zebra barcode solution deployment',
    summary: 'A major readymade garment exporter with five production facilities in Dhaka and Chittagong EPZs was experiencing costly labelling errors and barcode scanner failures that jeopardised shipment compliance. SPSL designed and deployed a unified Zebra Technologies solution across all five facilities.',
    outcomes: ['Zero labelling errors in 18 months', '40% reduction in rework costs', '5 facilities unified'],
    href: '/case-studies/garment-exporter-barcode-labelling',
    icon: Barcode,
    color: '#ea580c',
  },
  {
    title: 'National University Achieves 35% Print Cost Savings with SPSL\'s Campus-Wide MPS Programme',
    industry: 'Education',
    metric: '35% cost savings',
    metricDetail: 'reduction in total print costs; 100% uptime during examination periods',
    summary: 'A prominent national university in Dhaka was facing mounting print costs, an ageing fleet of mixed-brand printers consuming IT resources, and critical reliability failures during high-stakes examination periods. SPSL implemented a campus-wide MPS programme with standardised Ricoh MFPs on a cost-per-page model.',
    outcomes: ['35% total print cost savings', '100% uptime during exams', 'Department-level cost visibility'],
    href: '/case-studies/university-campus-mps',
    icon: GraduationCap,
    color: '#16a34a',
  },
]

export function CaseStudies() {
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
    <section ref={ref} className="py-16 md:py-24 bg-background" aria-label="Featured case studies">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Client Success Stories
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Discover how SPSL has helped Bangladesh&apos;s leading organisations overcome their printing technology challenges, reduce costs, and achieve measurable operational improvements.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {caseStudies.map((study, i) => (
            <div
              key={study.title}
              className={`group rounded-xl border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(i + 1) * 150}ms` }}
            >
              {/* Top color band with icon */}
              <div
                className="h-32 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: `${study.color}12` }}
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${study.color}20` }}
                >
                  <study.icon className="h-8 w-8" style={{ color: study.color }} />
                </div>
                <div className="absolute top-4 left-4">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold text-white"
                    style={{ backgroundColor: study.color }}
                  >
                    {study.industry}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3">
                  <span
                    className="text-2xl font-bold"
                    style={{ color: study.color }}
                  >
                    {study.metric}
                  </span>
                  <p className="text-xs text-text-muted mt-1">{study.metricDetail}</p>
                </div>

                <h3 className="text-base font-bold text-foreground mb-3 leading-snug">
                  {study.title}
                </h3>

                <p className="text-sm text-text-muted leading-relaxed mb-4 line-clamp-3">
                  {study.summary}
                </p>

                <ul className="space-y-1 mb-4">
                  {study.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-center gap-2 text-xs text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: study.color }} />
                      {outcome}
                    </li>
                  ))}
                </ul>

                <Link
                  href={study.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary transition-colors group/link"
                >
                  Read Full Story
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">Ready to be our next success story?</h3>
          <p className="text-text-muted text-sm mb-6 max-w-xl mx-auto">
            Talk to our solutions team about your printing challenges — we will design an approach that delivers measurable results for your organisation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl text-white transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--secondary)' }}
            >
              View All Case Studies
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border border-border text-foreground hover:bg-surface-hover transition-all"
            >
              Request a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
