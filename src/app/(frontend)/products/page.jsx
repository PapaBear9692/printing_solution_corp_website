import { ProductListing } from '@/components/ProductListing'

export const metadata = {
  title: 'Products | SPSL',
  description:
    "Explore SPSL's complete range of printing solutions in Bangladesh — office MFPs, production presses, wide-format, barcode & label, pre-press systems, and print management software.",
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams
  return <ProductListing categorySlug={''} searchParams={params} />
}
