'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Phone, MessageCircle, Shield, Truck, Wrench } from 'lucide-react'

export function BottomCTA() {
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
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      aria-label="Call to action"
    >
      <div className="container relative z-10 py-16 md:py-20">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
            Ready to Transform Your Workplace Printing?
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
            Talk to our expert team today. Whether you need a single office printer, a nationwide fleet, a production press, or a fully managed print services programme — SPSL has the solution, the experience, and the nationwide support network to deliver it.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 bg-white text-primary hover:bg-white/90"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="tel:16745"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl border border-white/30 text-white hover:bg-white/10 transition-all"
            >
              <Phone className="h-4 w-4" />
              Call Us: 16745
            </a>

            <a
              href="https://wa.me/8801730701919?text=Hello%2C%20I%20am%20interested%20in%20your%20printing%20solutions."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              style={{ backgroundColor: '#25D366', color: '#ffffff' }}
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>

          <p className="text-sm text-white/50 mb-8">
            Available Monday–Saturday, 9 AM–6 PM
          </p>

          {/* Trust signals */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/60">
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              No obligation quote
            </span>
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              Nationwide delivery & installation
            </span>
            <span className="flex items-center gap-2">
              <Wrench className="h-4 w-4" />
              Certified after-sales support
            </span>
          </div>

          {/* Contact details */}
          <div className="mt-10 pt-8 border-t border-white/10 grid sm:grid-cols-3 gap-4 text-sm text-white/60">
            <div>
              <span className="block text-white/40 text-xs uppercase tracking-wider mb-1">Hotline</span>
              <a href="tel:16745" className="text-white font-semibold hover:text-secondary transition-colors">16745</a>
            </div>
            <div>
              <span className="block text-white/40 text-xs uppercase tracking-wider mb-1">Mobile</span>
              <a href="tel:+8801730701919" className="text-white font-semibold hover:text-secondary transition-colors">01730 701919</a>
            </div>
            <div>
              <span className="block text-white/40 text-xs uppercase tracking-wider mb-1">Email</span>
              <a href="mailto:info@spslbd.com" className="text-white font-semibold hover:text-secondary transition-colors">info@spslbd.com</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
