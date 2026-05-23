'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Clock, Calendar } from 'lucide-react'

const fallbackPosts = [
  {
    category: 'Managed Print Services',
    title: 'The True Cost of Unmanaged Printing: What Every Bangladeshi Business Needs to Know',
    excerpt: 'Most organisations underestimate what they actually spend on printing. When you factor in paper, toner, maintenance, IT support time, and device downtime, the real cost can be two to three times higher than the invoice from your printer supplier.',
    date: '15 October 2026',
    readTime: '6 min read',
    slug: 'true-cost-unmanaged-printing',
    color: '#2563eb',
  },
  {
    category: 'Barcode & Label Solutions',
    title: 'How Bangladesh\'s RMG Sector is Eliminating Barcode Errors with Modern Label Printing Technology',
    excerpt: 'For Bangladesh\'s readymade garment industry, a single barcode error on a shipment carton can trigger costly buyer chargebacks. This article examines how leading garment factories are leveraging Zebra and TSC industrial barcode printers to achieve near-zero labelling error rates.',
    date: '22 October 2026',
    readTime: '5 min read',
    slug: 'rmg-barcode-labelling-solutions',
    color: '#ea580c',
  },
  {
    category: 'Wide-Format Printing',
    title: 'Wide-Format Printing in Bangladesh: Choosing the Right Plotter for Your Sign Shop or Agency',
    excerpt: 'The wide-format printing market in Bangladesh is growing rapidly, driven by demand from advertising agencies, sign shops, retail brands, and the construction industry. This practical buyer\'s guide covers the key considerations to help you make the right investment decision.',
    date: '05 November 2026',
    readTime: '7 min read',
    slug: 'wide-format-printer-buyer-guide-bangladesh',
    color: '#16a34a',
  },
]

export function LatestInsights({ posts }) {
  const data = posts?.length ? posts : fallbackPosts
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
    <section ref={ref} className="py-16 md:py-24 bg-background" aria-label="Latest insights">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Latest Insights
          </h2>
          <p className="mt-4 text-lg text-text-muted">
            Stay informed with practical guides, industry analysis, and expert commentary on printing technology, managed services, and digital workplace trends in Bangladesh.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {data.map((post, i) => (
            <div
              key={post.slug || post.title}
              className={`group rounded-xl border bg-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                inView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${(i + 1) * 150}ms` }}
            >
              {/* Placeholder image area */}
              <div
                className="h-48 relative overflow-hidden"
                style={{ backgroundColor: `${post.color}10` }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="text-4xl font-bold opacity-20"
                    style={{ color: post.color }}
                  >
                    {post.category[0]}
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold text-white"
                    style={{ backgroundColor: post.color }}
                  >
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-secondary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-text-muted mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date || (post.publishedDate ? new Date(post.publishedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary transition-colors group/link"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl border border-border text-foreground hover:bg-surface-hover transition-all"
          >
            View All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-3 text-sm text-text-muted">
            New articles published regularly — covering print technology, industry insights, product news, and tips for optimising your print environment.
          </p>
        </div>
      </div>
    </section>
  )
}
