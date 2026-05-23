import { fetchCollection } from '@/lib/fetchWithFallback'
import { fallbackCategories, fallbackProducts } from '@/lib/productFallbackData'
import { Breadcrumbs } from './Breadcrumbs'
import { BrandPills } from './BrandPills'
import { ProductFilters } from './ProductFilters'
import { ProductCard } from './ProductCard'

export async function ProductListing({ categorySlug, searchParams }) {
  const activeBrand = searchParams?.brand || ''

  // Fetch categories from DB with fallback
  const dbCategories = await fetchCollection('product-categories', {
    sort: 'order',
    fallbackData: fallbackCategories,
  })

  // Normalize categories
  const categories = dbCategories.map((c) =>
    c.slug
      ? c
      : { ...c, slug: c.slug || c.name?.toLowerCase().replace(/\s+/g, '-') },
  )

  // Build product query
  const where = { published: { equals: true } }
  if (categorySlug) {
    const categoryObj = categories.find((c) => c.slug === categorySlug)
    if (categoryObj?.id) {
      where.category = { equals: categoryObj.id }
    }
  }

  // Fetch products from DB with fallback
  const dbProducts = await fetchCollection('products', {
    sort: 'order',
    where,
    depth: 1,
    fallbackData: fallbackProducts.map((p) => ({
      ...p,
      category: p.categorySlug,
    })),
  })

  // Normalize products
  const products = dbProducts
    .map((p) => {
      const cat =
        typeof p.category === 'object' && p.category?.slug
          ? p.category
          : categories.find(
              (c) =>
                c.id === p.category ||
                c.slug === p.category ||
                c.name === p.category,
            )
      return {
        ...p,
        categorySlug: cat?.slug || p.categorySlug || '',
        category: cat || p.category,
      }
    })
    .filter((p) => {
      if (categorySlug && p.categorySlug !== categorySlug) return false
      if (activeBrand && p.brand !== activeBrand) return false
      return true
    })

  // Extract unique brands from visible products
  const allBrands = Array.from(new Set(products.map((p) => p.brand))).sort()

  // Breadcrumb items
  const breadcrumbItems = [{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }]
  if (categorySlug) {
    const cat = categories.find((c) => c.slug === categorySlug)
    if (cat) {
      breadcrumbItems.push({ label: cat.name, href: `/products/${cat.slug}` })
    }
  }
  if (activeBrand) {
    breadcrumbItems.push({ label: activeBrand })
  }

  const currentCategory = categories.find((c) => c.slug === categorySlug)
  const pageTitle = currentCategory?.name || 'All Products'
  const pageDescription =
    currentCategory?.intro ||
    'Explore SPSL\'s complete range of printing solutions in Bangladesh — office MFPs, production presses, wide-format, barcode & label, pre-press systems, and print management software.'

  return (
    <div className="py-12 md:py-16 bg-background min-h-screen">
      <div className="container">
        {/* Brand Pills */}
        <div className="mb-6">
          <BrandPills
            brands={allBrands}
            activeBrand={activeBrand}
            baseHref={categorySlug ? `/products/${categorySlug}` : '/products'}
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
              brands={allBrands}
              activeCategory={categorySlug}
              activeBrand={activeBrand}
            />
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {products.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {products.map((product) => (
                  <ProductCard key={product.slug || product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-text-muted">No products found matching your filters.</p>
                <a
                  href={categorySlug ? `/products/${categorySlug}` : '/products'}
                  className="inline-block mt-4 text-secondary hover:text-primary transition-colors"
                >
                  Clear filters
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
