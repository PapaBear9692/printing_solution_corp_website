import Link from 'next/link'

export function ProductCard({ product }) {
  const href = `/products/${product.categorySlug || product.category?.slug || 'all'}/${product.slug}`

  const thumbnailUrl =
    typeof product.thumbnail === 'object' && product.thumbnail?.url
      ? product.thumbnail.url
      : null

  return (
    <Link
      href={href}
      className="group block rounded-xl border border-surface-border bg-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-secondary/30"
    >
      {/* Thumbnail Image */}
      <div className="relative w-full aspect-[4/3] bg-surface-elevated overflow-hidden">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl font-bold text-text-muted/20">
              {product.brandName?.[0] || 'P'}
            </span>
          </div>
        )}
      </div>

      {/* Text Content */}
      <div className="p-5 space-y-2">
        <p className="text-sm font-semibold" style={{ color: 'var(--secondary)' }}>
          {product.brandName}
        </p>
        <p className="text-xs uppercase tracking-wider text-text-muted">
          {product.categoryName || ''}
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
