'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Printer,
  Factory,
  Maximize,
  Barcode,
  Palette,
  Code2,
} from 'lucide-react'

const iconMap = {
  Printer,
  Factory,
  Maximize,
  Barcode,
  Palette,
  Code2,
}

const fallbackProducts = [
  {
    name: 'Office Printing Solutions',
    description: 'Smart multifunction printers, laser printers, and all-in-one devices from Ricoh, HP, and Canon — engineered to power the modern Bangladeshi office with speed, reliability, and cost efficiency.',
    count: '30+ Products',
    href: '/products/office-printing-solutions',
    icon: 'Printer',
    color: '#2563eb',
  },
  {
    name: 'Digital Production Press',
    description: 'High-volume digital production presses from Ricoh and AGFA — delivering commercial-grade print quality, speed, and versatility for print service providers, publishers, and in-plant print operations.',
    count: '10+ Products',
    href: '/products/digital-production-press',
    icon: 'Factory',
    color: '#dc2626',
  },
  {
    name: 'Wide-Format & Large-Format Printing',
    description: 'Roland and Canon wide-format printers and plotters for signage, banners, vehicle wraps, architectural drawings, and retail display — bringing large-scale print capabilities to your business.',
    count: '15+ Products',
    href: '/products/wide-format-large-format',
    icon: 'Maximize',
    color: '#16a34a',
  },
  {
    name: 'Barcode & Label Solutions',
    description: 'Industrial and commercial barcode label printers, scanners, and mobile computers from Zebra, Honeywell, TSC, and Gainscha — the backbone of Bangladesh\'s retail, logistics, and manufacturing sectors.',
    count: '25+ Products',
    href: '/products/barcode-label-solutions',
    icon: 'Barcode',
    color: '#ea580c',
  },
  {
    name: 'Pre-Press Solutions',
    description: 'Professional pre-press equipment from Duplo, AGFA, Cron, and Scodix — covering plate-making, proofing, finishing, and UV coating solutions for commercial print houses and packaging producers.',
    count: '8+ Products',
    href: '/products/pre-press-solutions',
    icon: 'Palette',
    color: '#9333ea',
  },
  {
    name: 'Print Management Software',
    description: 'Intelligent print management and document workflow software that gives your organisation full visibility and control over your print environment — reducing costs, waste, and administrative overhead.',
    count: '5+ Solutions',
    href: '/products/print-management-software',
    icon: 'Code2',
    color: '#0d9488',
  },
]

function isCategoryCard(product) {
  return product.icon && product.color && product.count
}

export function ProductsShowcase({ products }) {
  const data = products?.length ? products : fallbackProducts
  const isDbProducts = data.length > 0 && !isCategoryCard(data[0])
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
    <section ref={ref} className="py-16 md:py-24 bg-background" aria-label="Product categories">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {isDbProducts ? 'Featured Products' : 'Discover Our Complete Product Range'}
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            {isDbProducts
              ? 'Hand-picked solutions from our catalogue — chosen for their performance, reliability, and popularity with Bangladeshi businesses.'
              : 'From desktop printers to production presses — we supply, install, and support the full spectrum of printing technology solutions.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((product, i) => {
            if (isDbProducts) {
              const catSlug = typeof product.category === 'object'
                ? product.category?.slug
                : product.categorySlug
              const href = `/products/${catSlug || 'all'}/${product.slug}`
              return (
                <Link
                  key={product.slug || product.id}
                  href={href}
                  className={`group block rounded-xl border border-surface-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-secondary/30 ${
                    inView ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${(i + 1) * 120}ms` }}
                >
                  <div className="space-y-2">
                    <p className="text-sm font-semibold" style={{ color: 'var(--secondary)' }}>
                      {product.brand}
                    </p>
                    <p className="text-xs uppercase tracking-wider text-text-muted">
                      {typeof product.category === 'object'
                        ? product.category?.name
                        : product.category}
                    </p>
                    <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-secondary transition-colors">
                      {product.name}
                    </h3>
                    {product.shortDescription && (
                      <p className="text-sm text-text-muted line-clamp-2">{product.shortDescription}</p>
                    )}
                  </div>
                </Link>
              )
            }

            const Icon = iconMap[product.icon] || Printer
            return (
              <div
                key={product.name}
                className={`group rounded-xl border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  inView ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${(i + 1) * 120}ms` }}
              >
                <div
                  className="h-40 flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: `${product.color}10` }}
                >
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${product.color}20` }}
                  >
                    <Icon className="h-10 w-10" style={{ color: product.color }} />
                  </div>
                  <div className="absolute inset-0 opacity-5">
                    <svg width="100%" height="100%">
                      <defs>
                        <pattern id={`dots-${i}`} x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                          <circle cx="2" cy="2" r="1" fill={product.color} />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill={`url(#dots-${i})`} />
                    </svg>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ backgroundColor: product.color }}
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                      {product.count}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{product.name}</h3>
                  <p className="text-sm text-text-muted leading-relaxed mb-4">{product.description}</p>
                  <Link
                    href={product.href || `/products/${product.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary transition-colors group/link"
                  >
                    View {product.name.split(' ')[0]} Solutions
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-foreground font-semibold mb-2">Can&apos;t find what you&apos;re looking for?</p>
          <p className="text-text-muted text-sm mb-6">
            Our product specialists are here to help you identify the right solution for your specific business requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl text-white transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--secondary)' }}
            >
              {isDbProducts ? 'Browse All Products' : 'Browse Full Catalogue'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border border-border text-foreground hover:bg-surface-hover transition-all"
            >
              Speak to a Specialist
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
