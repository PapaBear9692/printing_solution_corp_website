'use client'

import Link from 'next/link'

export function ProductFilters({ categories, brands, activeCategory, activeBrand }) {
  return (
    <div className="space-y-8">
      {/* Category Filter */}
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
          Category
        </h4>
        <div className="space-y-1">
          <Link
            href="/products"
            className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
              !activeCategory
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-surface-hover'
            }`}
          >
            All Categories
          </Link>
          {categories.map((cat) => {
            const slug = typeof cat === 'string' ? cat : cat.slug
            const name = typeof cat === 'string' ? cat : cat.name
            const isActive = activeCategory === slug
            return (
              <Link
                key={slug}
                href={`/products/${slug}`}
                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-surface-hover'
                }`}
              >
                {name}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
          Brand
        </h4>
        <div className="space-y-1">
          <Link
            href={activeCategory ? `/products/${activeCategory}` : '/products'}
            className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
              !activeBrand
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-surface-hover'
            }`}
          >
            All Brands
          </Link>
          {brands.map((brand) => (
            <Link
              key={brand}
              href={
                activeCategory
                  ? `/products/${activeCategory}?brand=${encodeURIComponent(brand)}`
                  : `/products?brand=${encodeURIComponent(brand)}`
              }
              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                activeBrand === brand
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-surface-hover'
              }`}
            >
              {brand}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
