import Link from 'next/link'

export function ProductCard({ product }) {
  const href = `/products/${product.categorySlug || product.category?.slug || 'all'}/${product.slug}`

  return (
    <Link
      href={href}
      className="group block rounded-xl border border-surface-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-secondary/30"
    >
      <div className="space-y-2">
        <p className="text-sm font-semibold" style={{ color: 'var(--secondary)' }}>
          {product.brand}
        </p>
        <p className="text-xs uppercase tracking-wider text-text-muted">
          {typeof product.category === 'string' ? product.category : product.category?.name || ''}
        </p>
        <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-secondary transition-colors">
          {product.name}
        </h3>
        {product.shortDescription && (
          <p className="text-sm text-text-muted line-clamp-2">{product.shortDescription}</p>
        )}
      </div>
    </Link>
  )
}
