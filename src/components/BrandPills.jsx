'use client'

export function BrandPills({ brands, activeBrand, onBrandChange }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        onClick={() => onBrandChange('')}
        className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
          !activeBrand
            ? 'bg-primary text-white'
            : 'bg-surface-elevated text-text-secondary border border-surface-border hover:border-secondary/40'
        }`}
      >
        All Brands
      </button>
      {brands.map((brand) => (
        <button
          key={brand}
          onClick={() => onBrandChange(brand)}
          className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeBrand === brand
              ? 'bg-primary text-white'
              : 'bg-surface-elevated text-text-secondary border border-surface-border hover:border-secondary/40'
          }`}
        >
          {brand}
        </button>
      ))}
    </div>
  )
}
