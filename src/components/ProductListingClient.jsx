'use client'

import { useState, useMemo, useEffect } from 'react'
import { Breadcrumbs } from './Breadcrumbs'
import { BrandPills } from './BrandPills'
import { ProductFilters } from './ProductFilters'
import { ProductCard } from './ProductCard'

export function ProductListingClient({ products, categories, brands, initialCategory, initialBrand }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory || '')
  const [activeBrand, setActiveBrand] = useState(initialBrand || '')

  // Filter products client-side
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (activeCategory) {
        const catSlugs = Array.isArray(p.categorySlugs)
          ? p.categorySlugs
          : [p.categorySlug].filter(Boolean)
        if (!catSlugs.includes(activeCategory)) return false
      }
      if (activeBrand && p.brandName !== activeBrand) return false
      return true
    })
  }, [products, activeCategory, activeBrand])

  // Extract brands from visible products
  const visibleBrands = useMemo(() => {
    const set = new Set(filteredProducts.map((p) => p.brandName).filter(Boolean))
    return Array.from(set).sort()
  }, [filteredProducts])

  // Sync URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()
    if (activeCategory) params.set('category', activeCategory)
    if (activeBrand) params.set('brand', activeBrand)
    const query = params.toString()
    const url = query ? `/products?${query}` : '/products'
    history.replaceState(null, '', url)
  }, [activeCategory, activeBrand])

  // Build breadcrumbs
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
  ]
  if (activeCategory) {
    const cat = categories.find((c) => c.slug === activeCategory)
    if (cat) {
      breadcrumbItems.push({ label: cat.name })
    }
  }
  if (activeBrand) {
    breadcrumbItems.push({ label: activeBrand })
  }

  const currentCategory = categories.find((c) => c.slug === activeCategory)
  const pageTitle = currentCategory?.name || 'All Products'
  const pageDescription =
    currentCategory?.intro ||
    "Explore SPSL's complete range of printing solutions in Bangladesh — office MFPs, production presses, wide-format, barcode & label, pre-press systems, and print management software."

  const handleCategoryChange = (slug) => {
    setActiveCategory(slug === activeCategory ? '' : slug)
  }

  const handleBrandChange = (brand) => {
    setActiveBrand(brand === activeBrand ? '' : brand)
  }

  const clearFilters = () => {
    setActiveCategory('')
    setActiveBrand('')
  }

  const hasActiveFilters = activeCategory || activeBrand

  return (
    <div className="py-12 md:py-16 bg-background min-h-screen">
      <div className="container">
        {/* Brand Pills */}
        <div className="mb-6">
          <BrandPills
            brands={visibleBrands}
            activeBrand={activeBrand}
            onBrandChange={handleBrandChange}
          />
        </div>

        {/* Breadcrumbs */}
        <div className="mb-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {pageTitle}
          </h1>
          <p className="mt-3 text-lg text-text-muted max-w-3xl">{pageDescription}</p>
        </div>

        {/* Content Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <ProductFilters
              categories={categories}
              brands={brands}
              activeCategory={activeCategory}
              activeBrand={activeBrand}
              onCategoryChange={handleCategoryChange}
              onBrandChange={handleBrandChange}
              onClearFilters={clearFilters}
            />
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.slug || product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-text-muted">No products found matching your filters.</p>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="inline-block mt-4 text-secondary hover:text-primary transition-colors"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
