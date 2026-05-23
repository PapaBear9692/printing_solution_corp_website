import { ProductListing } from '@/components/ProductListing'
import { PageHero } from '@/components/PageHero'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata = {
  title: 'Products | SPSL',
  description:
    "Explore SPSL's complete range of printing solutions in Bangladesh — office MFPs, production presses, wide-format, barcode & label, pre-press systems, and print management software.",
}

export default async function ProductsPage({ searchParams }) {
  return (
    <>
      <PageHero
        title="All Products"
        accentWord="Products"
        subtitle="Browse our complete catalogue of printing technology solutions — from office MFPs to industrial production presses, barcode systems, and wide-format printers."
      />
      <div className="container pt-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products' },
          ]}
        />
      </div>
      <ProductListing searchParams={searchParams} />
    </>
  )
}
