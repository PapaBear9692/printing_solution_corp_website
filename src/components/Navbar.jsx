'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Logo } from './Logo'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

const productCategories = [
  { name: 'Office Printing Solutions', slug: 'office-printing' },
  { name: 'Digital Production Press', slug: 'digital-production-press' },
  { name: 'Wide-Format & Large-Format', slug: 'wide-format' },
  { name: 'Barcode & Label Solutions', slug: 'barcode-label' },
  { name: 'Pre-Press Solutions', slug: 'prepress' },
  { name: 'Print Management Software', slug: 'print-software' },
]

const otherLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Brands', href: '/brands' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-text-secondary hover:text-primary transition-colors"
          >
            Home
          </Link>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <Link
              href="/products"
              className="flex items-center gap-1 text-sm font-medium text-text-secondary hover:text-primary transition-colors py-5"
            >
              Products
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </Link>
            {productsOpen && (
              <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 rounded-xl shadow-lg py-2 overflow-hidden">
                {productCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products?category=${cat.slug}`}
                    className="block px-4 py-2.5 text-sm text-text-secondary hover:text-primary hover:bg-surface-hover transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
                <div className="border-t border-surface-border mt-1 pt-1">
                  <Link
                    href="/products"
                    className="block px-4 py-2.5 text-sm font-semibold text-secondary hover:text-primary hover:bg-surface-hover transition-colors"
                  >
                    All Products
                  </Link>
                </div>
              </div>
            )}
          </div>

          {otherLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:16745"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
          >
            <Phone className="h-4 w-4" />
            16745
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
            style={{ backgroundColor: 'var(--secondary)' }}
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-surface-hover"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="container py-4 space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-text-secondary hover:text-primary transition-colors py-2"
            >
              Home
            </Link>

            {/* Mobile Products Accordion */}
            <div>
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="flex items-center justify-between w-full text-base font-medium text-text-secondary hover:text-primary transition-colors py-2"
              >
                Products
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileProductsOpen && (
                <div className="pl-4 space-y-1 pb-2">
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products/${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block text-sm text-text-muted hover:text-primary transition-colors py-1.5"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm font-semibold text-secondary hover:text-primary transition-colors py-1.5"
                  >
                    All Products
                  </Link>
                </div>
              )}
            </div>

            {otherLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-base font-medium text-text-secondary hover:text-primary transition-colors py-2"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-surface-border flex flex-col gap-3">
              <a
                href="tel:16745"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                <Phone className="h-4 w-4" />
                16745
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
                style={{ backgroundColor: 'var(--secondary)' }}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
