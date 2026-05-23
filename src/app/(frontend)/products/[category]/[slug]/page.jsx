import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fetchCollection } from '@/lib/fetchWithFallback'
import { fallbackProducts, fallbackCategories } from '@/lib/productFallbackData'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ArrowRight, Phone, Mail, FileText } from 'lucide-react'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const product = fallbackProducts.find((p) => p.slug === slug)
  return {
    title: product?.metaTitle || `${product?.name} | SPSL`,
    description: product?.metaDescription || '',
  }
}

export default async function ProductDetailPage({ params }) {
  const { category, slug } = await params

  // Fetch products from DB with fallback
  const dbProducts = await fetchCollection('products', {
    where: { slug: { equals: slug } },
    depth: 2,
    fallbackData: fallbackProducts,
  })

  const product = dbProducts.find(
    (p) =>
      p.slug === slug ||
      (typeof p.category === 'object' && p.category?.slug === category),
  )

  if (!product) {
    notFound()
  }

  // Normalize category
  let categorySlug = category
  let categoryName = ''
  if (typeof product.category === 'object' && product.category) {
    categorySlug = product.category.slug || category
    categoryName = product.category.name || ''
  } else if (typeof product.category === 'string') {
    const cat = fallbackCategories.find((c) => c.slug === product.category)
    categorySlug = cat?.slug || product.category
    categoryName = cat?.name || product.category
  } else {
    categoryName = product.categorySlug || category
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    {
      label: categoryName || 'Products',
      href: `/products/${categorySlug}`,
    },
    { label: product.name },
  ]

  const features = Array.isArray(product.keyFeatures)
    ? product.keyFeatures.map((f) =>
        typeof f === 'string' ? f : f.feature,
      )
    : []

  const specs = Array.isArray(product.specifications)
    ? product.specifications.map((s) =>
        typeof s === 'object' ? s : { label: '', value: '' },
      )
    : []

  return (
    <div className="py-12 md:py-16 bg-background min-h-screen">
      <div className="container">
        {/* Breadcrumbs */}
        <div className="mb-8">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        {/* Hero Section */}
        <div className="mb-12">
          <div className="max-w-4xl">
            <p
              className="text-sm font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--secondary)' }}
            >
              {product.brand}
            </p>
            <p className="text-sm text-text-muted mb-3">
              {product.subCategory || categoryName}
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6">
              {product.name}
            </h1>
            {product.shortDescription && (
              <p className="text-lg text-text-muted leading-relaxed mb-8">
                {product.shortDescription}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl text-white transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--secondary)' }}
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="tel:16745"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-xl border border-border text-foreground hover:bg-surface-hover transition-all"
              >
                <Phone className="h-4 w-4" />
                Call 16745
              </a>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-12">
            {/* Key Features */}
            {features.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Key Features
                </h2>
                <ul className="space-y-3">
                  {features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-text-secondary"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: 'var(--secondary)' }}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Overview */}
            {product.overview && (
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Product Overview
                </h2>
                <div className="prose prose-slate max-w-none">
                  {product.overview.split('\n\n').map((para, i) => (
                    <p key={i} className="text-text-secondary leading-relaxed mb-4">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Use Cases */}
            {product.useCases && (
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Use Cases &amp; Applications
                </h2>
                <div className="prose prose-slate max-w-none">
                  {product.useCases.split('\n\n').map((para, i) => (
                    <p key={i} className="text-text-secondary leading-relaxed mb-4">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Why Choose */}
            {product.whyChoose && (
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Why Choose from SPSL
                </h2>
                <div className="prose prose-slate max-w-none">
                  {product.whyChoose.split('\n\n').map((para, i) => (
                    <p key={i} className="text-text-secondary leading-relaxed mb-4">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* Compatible Media */}
            {product.compatibleMedia && (
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Compatible Media &amp; Consumables
                </h2>
                <div className="prose prose-slate max-w-none">
                  {product.compatibleMedia.split('\n\n').map((para, i) => (
                    <p key={i} className="text-text-secondary leading-relaxed mb-4">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Specifications */}
            {specs.length > 0 && (
              <div className="rounded-xl border border-surface-border bg-card p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-secondary" />
                  Technical Specifications
                </h3>
                <div className="space-y-3">
                  {specs.map((spec, i) => (
                    <div
                      key={i}
                      className="flex flex-col sm:flex-row sm:justify-between gap-1 pb-3 border-b border-surface-border last:border-0 last:pb-0"
                    >
                      <span className="text-sm font-medium text-text-muted">
                        {spec.label}
                      </span>
                      <span className="text-sm text-foreground text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact CTA */}
            <div
              className="rounded-xl p-6 text-white"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <h3 className="text-lg font-bold mb-2">
                Need a Quote or Demo?
              </h3>
              <p className="text-sm text-white/70 mb-6">
                Our product specialists are ready to help you find the right
                solution for your business.
              </p>
              <div className="space-y-3">
                <a
                  href="tel:16745"
                  className="flex items-center gap-2 text-sm text-white hover:text-secondary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Hotline: 16745
                </a>
                <a
                  href="mailto:info@spslbd.com"
                  className="flex items-center gap-2 text-sm text-white hover:text-secondary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  info@spslbd.com
                </a>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center justify-center gap-2 w-full px-6 py-3 text-sm font-semibold rounded-xl bg-white text-primary hover:bg-white/90 transition-all"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
