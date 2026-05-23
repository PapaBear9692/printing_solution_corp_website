import Link from 'next/link'
import { Logo } from './Logo'
import { MapPin, Phone, Mail, Clock, Facebook, Linkedin, Youtube } from 'lucide-react'

const footerLinks = {
  products: [
    { label: 'Office Printing', href: '/products/office-printing-solutions' },
    { label: 'Production Press', href: '/products/digital-production-press' },
    { label: 'Wide-Format', href: '/products/wide-format-large-format' },
    { label: 'Barcode & Label', href: '/products/barcode-label-solutions' },
    { label: 'Pre-Press', href: '/products/pre-press-solutions' },
    { label: 'Print Software', href: '/products/print-management-software' },
  ],
  services: [
    { label: 'Managed Print Services', href: '/services/managed-print-services' },
    { label: 'Technical Support', href: '/services/technical-support' },
    { label: 'Software Implementation', href: '/services/software-implementation' },
    { label: 'Installation', href: '/services/installation' },
    { label: 'Training', href: '/services/training' },
    { label: 'Colour Management', href: '/services/colour-management' },
  ],
  company: [
    { label: 'About SPSL', href: '/about' },
    { label: 'Our Brands', href: '/brands' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/contact/careers' },
    { label: 'Contact Us', href: '/contact' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-surface-border bg-background" aria-label="Footer">
      {/* Main footer */}
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/">
              <Logo className="h-8 w-auto" />
            </Link>
            <p className="text-sm text-text-muted leading-relaxed max-w-sm">
              Bangladesh&apos;s most trusted printing technology partner. Authorised distributor
              for 12 world-leading brands with 9 branches nationwide.
            </p>
            <div className="space-y-3 text-sm text-text-muted">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>House #53, Road #06, Block #C, Niketon, Gulshan-1, Dhaka-1212</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href="tel:16745" className="hover:text-primary transition-colors">
                  Hotline: 16745
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:info@spslbd.com" className="hover:text-primary transition-colors">
                  info@spslbd.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>Sat–Thu: 9:00 AM – 6:00 PM</span>
              </div>
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
              Products
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches mini map area */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
              Branches
            </h4>
            <div className="space-y-2 text-sm text-text-muted">
              <p>Dhaka HQ</p>
              <p>Chattagram</p>
              <p>Gazipur</p>
              <p>Savar</p>
              <p>Cumilla</p>
              <p>Bogura</p>
              <p>Jashore</p>
              <p>Rajshahi</p>
              <p>Rangpur</p>
            </div>
            <Link
              href="/branches"
              className="inline-block mt-3 text-sm font-medium text-secondary hover:underline"
            >
              View All Branches →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface-border">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Smart Printing Solution Ltd. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all"
            >
              <Youtube className="h-4 w-4" />
            </a>
            <span className="text-xs text-text-muted/60 ml-2">Bangladesh · Since 2014</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
