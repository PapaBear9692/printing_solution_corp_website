'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { Calendar, MapPin, Handshake, Package, Users } from 'lucide-react'

const stats = [
  { icon: Calendar, value: 12, suffix: '', label: 'Years in Business in Bangladesh', context: 'Founded in 2014, grown nationwide' },
  { icon: MapPin, value: 9, suffix: '', label: 'Branch Offices Nationwide', context: 'From Dhaka to Rajshahi' },
  { icon: Handshake, value: 12, suffix: '', label: 'Authorised Brand Partners', context: 'Ricoh, HP, Zebra, Canon + 8 more' },
  { icon: Package, value: 93, suffix: '+', label: 'Products in Our Catalogue', context: 'Widest range in Bangladesh' },
  { icon: Users, value: 1000, suffix: '+', label: 'Clients Served', context: 'Across 8 major industries' },
]

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  const startTime = useRef(null)

  useEffect(() => {
    if (!start) {
      startTime.current = null
      return
    }
    let animationId
    const step = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) {
        animationId = requestAnimationFrame(step)
      }
    }
    animationId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationId)
  }, [target, duration, start])

  return count
}

function StatItem({ icon: Icon, value, suffix, label, context, start }) {
  const count = useCountUp(value, 2500, start)
  return (
    <div className="flex flex-col items-center text-center px-4 py-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 mb-4">
        <Icon className="h-6 w-6 text-white/90" />
      </div>
      <div className="text-4xl md:text-5xl font-bold mb-1" style={{ color: 'var(--accent)' }}>
        {count}
        {suffix}
      </div>
      <div className="text-sm font-semibold text-white uppercase tracking-wider mb-1">{label}</div>
      <div className="text-xs text-white/50 max-w-[200px]">{context}</div>
    </div>
  )
}

export function StatisticsBar() {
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
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      aria-label="Company statistics"
    >
      <div className="container relative z-10 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:divide-x md:divide-white/10">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} start={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
