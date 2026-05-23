import { ProductListing } from '@/components/ProductListing'
import { fallbackCategories } from '@/lib/productFallbackData'

export async function generateStaticParams() {
  return fallbackCategories.map((cat) => ({
    category: cat.slug,
  }))
}

export async function generateMetadata({ params }) {
  const { category } = await params
  const cat = fallbackCategories.find((c) => c.slug === category)
  return {
    title: cat ? `${cat.name} | Products | SPSL` : 'Products | SPSL',
    description:
      cat?.description ||
      "Explore SPSL's complete range of printing solutions in Bangladesh.",
  }
}

export default async function CategoryPage({ params, searchParams }) {
  const { category } = await params
  const sp = await searchParams
  return <ProductListing categorySlug={category} searchParams={sp} />
}
