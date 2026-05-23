'use client'

import { useEffect, useRef, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'We have been working with SPSL for over four years, and the consistency of their service is remarkable. When we rolled out a fleet upgrade across 22 of our branches, their team managed the entire process — logistics, installation, network configuration, and staff training — without a single disruption to our operations. The Ricoh MFPs they recommended have cut our per-page cost by nearly 30%.',
    name: 'Md. Ashraful Haque',
    title: 'Head of Information Technology',
    company: 'Premier Community Bank Ltd.',
    industry: 'Banking & Financial Services',
  },
  {
    quote: 'In garment manufacturing, accurate barcode labelling is absolutely critical to our export compliance and supply chain efficiency. SPSL introduced us to Zebra industrial barcode printers and handled the full deployment across our three production facilities in Gazipur and Savar. The transition was smooth, and their after-sales support has been outstanding.',
    name: 'Farzana Begum',
    title: 'Chief Operations Officer',
    company: 'Apex Garments Industries Ltd.',
    industry: 'Manufacturing & Industrial',
  },
  {
    quote: 'Managing price labels and shelf tags across 47 retail outlets is no small task. Before SPSL, we had three different printer brands from three different suppliers, and downtime was a constant headache. SPSL unified our label printing infrastructure under a single managed print contract — one invoice, one point of contact, one SLA.',
    name: 'Tahmid Rahman',
    title: 'Director of Retail Operations',
    company: 'FreshMart Superstore Group',
    industry: 'Retail & FMCG',
  },
  {
    quote: 'Our university prints millions of pages per academic year — examination papers, certificates, administrative documents, and student materials. SPSL proposed a comprehensive managed print services solution that included new Ricoh MFPs on a cost-per-page model, along with print management software that allows us to control and monitor usage by department. The result has been a 35% reduction in our annual print expenditure.',
    name: 'Professor Dr. Saidur Rahman',
    title: 'Registrar',
    company: 'National Institute of Science & Technology, Dhaka',
    industry: 'Education',
  },
  {
    quote: 'As a government department, we are held to strict standards of accountability, efficiency, and value for public money. SPSL\'s managed print services proposal offered transparent, predictable costs and a guaranteed service level — both essential for public sector budgeting. The usage reports they provide are detailed and easy to interpret.',
    name: 'Md. Jahangir Hossain',
    title: 'Director of Administration',
    company: 'Bangladesh Directorate of Infrastructure Development',
    industry: 'Government & Public Sector',
  },
]

export function Testimonials() {
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const ref = useRef(null)
  const [isPaused, setIsPaused] = useState(false)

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

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isPaused])

  const goPrev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  const goNext = () => setActive((prev) => (prev + 1) % testimonials.length)

  return (
    <section ref={ref} className="py-16 md:py-24 bg-background" aria-label="Client testimonials">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Real results, real organisations, real trust — from Bangladesh&apos;s leading enterprises.
          </p>
        </div>

        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="w-full flex-shrink-0 px-4">
                  <div className="rounded-xl bg-card border p-8 md:p-10 relative">
                    {/* Quote mark */}
                    <div className="absolute top-6 left-6 opacity-10">
                      <Quote className="h-16 w-16 text-secondary" />
                    </div>

                    <div className="relative z-10">
                      {/* Stars */}
                      <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} className="h-5 w-5 fill-accent text-accent" />
                        ))}
                      </div>

                      <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>

                      <div className="flex items-center gap-4">
                        {/* Avatar placeholder */}
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                          {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{t.name}</div>
                          <div className="text-sm text-text-muted">
                            {t.title}, {t.company}
                          </div>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                            {t.industry}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goPrev}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card hover:bg-surface-hover transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="relative h-2 rounded-full transition-all duration-300 overflow-hidden"
                  style={{
                    width: i === active ? 28 : 8,
                    backgroundColor: 'var(--surface-border)',
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                >
                  {i === active && (
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: 'var(--secondary)',
                        animation: isPaused ? 'none' : 'progress-fill 6s linear forwards',
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={goNext}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card hover:bg-surface-hover transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
