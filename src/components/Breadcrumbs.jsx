import Link from 'next/link'

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={item.href || item.label} className="flex items-center gap-2">
              {i > 0 && <span className="text-surface-border">/</span>}
              {isLast || !item.href ? (
                <span className={isLast ? 'text-foreground font-medium' : ''}>{item.label}</span>
              ) : (
                <Link href={item.href} className="hover:text-primary transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
