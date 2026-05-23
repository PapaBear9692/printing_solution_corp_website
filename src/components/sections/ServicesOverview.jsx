'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  RefreshCw,
  Wrench,
  Laptop,
  Plug,
  GraduationCap,
  FolderOpen,
  Palette,
  Smartphone,
} from 'lucide-react'

const services = [
  {
    name: 'Managed Print Services (MPS)',
    description: 'End-to-end management of your entire print fleet — covering devices, supplies, maintenance, and reporting under one transparent contract.',
    href: '/services/managed-print-services',
    icon: RefreshCw,
  },
  {
    name: 'Technical Support & Maintenance',
    description: 'Rapid on-site and remote technical support from certified engineers, backed by nationwide spare parts availability and SLA-governed response times.',
    href: '/services/technical-support',
    icon: Wrench,
  },
  {
    name: 'Software Implementation',
    description: 'Expert deployment of print management and document workflow software, seamlessly integrated with your existing IT infrastructure and business systems.',
    href: '/services/software-implementation',
    icon: Laptop,
  },
  {
    name: 'Installation & Commissioning',
    description: 'Professional installation and network commissioning of all printing equipment by certified SPSL engineers, ensuring optimal performance from day one.',
    href: '/services/installation',
    icon: Plug,
  },
  {
    name: 'Training & User Enablement',
    description: 'Structured training programmes for administrators, IT teams, and end users — delivered on-site or at SPSL\'s training centres in English and Bengali.',
    href: '/services/training',
    icon: GraduationCap,
  },
  {
    name: 'Document Management Solutions',
    description: 'Digital document capture, archiving, workflow automation, and secure retrieval solutions that eliminate paper bottlenecks and transform document-heavy processes.',
    href: '/services/document-management',
    icon: FolderOpen,
  },
  {
    name: 'Colour Management Services',
    description: 'Professional colour calibration, ICC profiling, and press proofing services ensuring consistent, brand-accurate colour reproduction across all your print output.',
    href: '/services/colour-management',
    icon: Palette,
  },
  {
    name: 'Mobile Document Services',
    description: 'Secure mobile printing and scanning solutions enabling your workforce to print, scan, and retrieve documents from any device, anywhere in your organisation.',
    href: '/services/mobile-document-services',
    icon: Smartphone,
  },
]

export function ServicesOverview() {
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
    <section
      ref={ref}
      className="py-16 md:py-24 relative overflow-hidden"
      aria-label="Services overview"
    >
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Comprehensive Printing Services
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Beyond products, SPSL delivers the expert services that ensure your printing technology investment performs at its peak — from day one and throughout its entire operational life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <Link
              key={service.name}
              href={service.href}
              className={`group rounded-xl p-6 transition-all duration-300 hover:bg-white/10 bg-white/5 border border-white/10 ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 mb-4 group-hover:bg-secondary/20 transition-colors">
                  <service.icon className="h-7 w-7 text-white group-hover:text-secondary transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{service.name}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{service.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold rounded-xl border border-white/30 text-white hover:bg-white/10 transition-all"
          >
            Explore All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-sm text-white/50">
            Talk to our service team about a solution tailored to your organisation&apos;s needs. Call{' '}
            <a href="tel:16745" className="text-white/80 hover:text-white underline">
              16745
            </a>{' '}
            or{' '}
            <Link href="/contact" className="text-white/80 hover:text-white underline">
              Request a Callback
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
