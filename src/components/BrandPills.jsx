'use client'

import Link from 'next/link'

export function BrandPills({ brands, activeBrand, baseHref }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Link
        href={baseHref}
        className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
          !activeBrand
            ? 'bg-primary text-white'
            : 'bg-surface-elevated text-text-secondary border border-surface-border hover:border-secondary/40'
        }`}
      >
        All Brands
      </Link>
      {brands.map((brand) => (
        <Link
          key={brand}
          href={`${baseHref}?brand=${encodeURIComponent(brand)}`}
          className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeBrand === brand
              ? 'bg-primary text-white'
              : 'bg-surface-elevated text-text-secondary border border-surface-border hover:border-secondary/40'
          }`}
        >
          {brand}
        </Link>
      ))}
    </div>
  )
}
