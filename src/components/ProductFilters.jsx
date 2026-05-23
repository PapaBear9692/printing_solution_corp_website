'use client'

import { X } from 'lucide-react'

export function ProductFilters({
  categories,
  brands,
  activeCategory,
  activeBrand,
  onCategoryChange,
  onBrandChange,
  onClearFilters,
}) {
  const hasActiveFilters = activeCategory || activeBrand

  return (
    <div className="space-y-8">
      {/* Active Filter Tags */}
      {hasActiveFilters && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Active Filters
            </h4>
            <button
              onClick={onClearFilters}
              className="text-xs text-secondary hover:text-primary transition-colors"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeCategory && (
              <button
                onClick={() => onCategoryChange(activeCategory)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                {categories.find((c) => c.slug === activeCategory)?.name || activeCategory}
                <X className="h-3 w-3" />
              </button>
            )}
            {activeBrand && (
              <button
                onClick={() => onBrandChange(activeBrand)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-secondary text-white hover:bg-secondary/90 transition-colors"
              >
                {activeBrand}
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
          Category
        </h4>
        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange('')}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              !activeCategory
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-surface-hover'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => {
            const slug = typeof cat === 'string' ? cat : cat.slug
            const name = typeof cat === 'string' ? cat : cat.name
            const isActive = activeCategory === slug
            return (
              <button
                key={slug}
                onClick={() => onCategoryChange(slug)}
                className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-surface-hover'
                }`}
              >
                {name}
              </button>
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
          <button
            onClick={() => onBrandChange('')}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              !activeBrand
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-surface-hover'
            }`}
          >
            All Brands
          </button>
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => onBrandChange(brand)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                activeBrand === brand
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-surface-hover'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
