import { fetchCollection } from '@/lib/fetchWithFallback'
import { fallbackCategories, fallbackProducts } from '@/lib/productFallbackData'
import { ProductListingClient } from './ProductListingClient'

export async function ProductListing({ searchParams }) {
  const sp = await searchParams
  const initialCategory = sp?.category || ''
  const initialBrand = sp?.brand || ''

  // Fetch categories from DB with fallback
  const dbCategories = await fetchCollection('product-categories', {
    sort: 'order',
    fallbackData: fallbackCategories,
  })

  const categories = dbCategories.map((c) => ({
    ...c,
    slug: c.slug || c.name?.toLowerCase().replace(/\s+/g, '-'),
  }))

  // Fetch brands from DB with fallback
  const dbBrands = await fetchCollection('brands', {
    sort: 'name',
    fallbackData: [],
  })

  // Build a map of brand IDs to names for normalization
  const brandMap = new Map()
  dbBrands.forEach((b) => {
    if (b.id) brandMap.set(String(b.id), b.name)
    if (b.slug) brandMap.set(b.slug, b.name)
  })

  // Fetch all products from DB with fallback
  const dbProducts = await fetchCollection('products', {
    sort: 'order',
    where: { published: { equals: true } },
    depth: 2,
    fallbackData: fallbackProducts.map((p) => ({
      ...p,
      category: p.categorySlug,
    })),
  })

  // Normalize products into a consistent shape
  const products = dbProducts.map((p) => {
    // Brand normalization
    let brandName = ''
    if (typeof p.brand === 'object' && p.brand?.name) {
      brandName = p.brand.name
    } else if (typeof p.brand === 'number' || typeof p.brand === 'string') {
      brandName = brandMap.get(String(p.brand)) || p.brandName || ''
    } else {
      brandName = p.brandName || p.brand || ''
    }

    // Category normalization (now supports multiple categories)
    let categorySlugs = []
    let categoryName = ''
    let categorySlug = ''

    if (Array.isArray(p.category)) {
      // Multiple categories from DB
      p.category.forEach((cat) => {
        if (typeof cat === 'object' && cat?.slug) {
          categorySlugs.push(cat.slug)
          if (!categoryName) categoryName = cat.name
          if (!categorySlug) categorySlug = cat.slug
        } else if (typeof cat === 'string' || typeof cat === 'number') {
          const found = categories.find((c) => String(c.id) === String(cat))
          if (found) {
            categorySlugs.push(found.slug)
            if (!categoryName) categoryName = found.name
            if (!categorySlug) categorySlug = found.slug
          }
        }
      })
    } else if (typeof p.category === 'object' && p.category?.slug) {
      // Single category object from DB
      categorySlugs.push(p.category.slug)
      categoryName = p.category.name
      categorySlug = p.category.slug
    } else if (typeof p.category === 'string') {
      // Fallback data string
      const found = categories.find((c) => c.slug === p.category || c.name === p.category)
      if (found) {
        categorySlugs.push(found.slug)
        categoryName = found.name
        categorySlug = found.slug
      } else {
        categorySlugs.push(p.category)
        categoryName = p.category
        categorySlug = p.categorySlug || p.category
      }
    }

    // Thumbnail normalization
    const thumbnail =
      typeof p.thumbnail === 'object' && p.thumbnail?.url ? p.thumbnail : null

    // Images normalization
    const images = Array.isArray(p.images)
      ? p.images.filter((item) => item && (item.image || item.url))
      : []

    return {
      ...p,
      brandName,
      categoryName,
      categorySlug,
      categorySlugs,
      thumbnail,
      images,
    }
  })

  // Extract unique brands from all products
  const allBrands = Array.from(new Set(products.map((p) => p.brandName).filter(Boolean))).sort()

  return (
    <ProductListingClient
      products={products}
      categories={categories}
      brands={allBrands}
      initialCategory={initialCategory}
      initialBrand={initialBrand}
    />
  )
}
