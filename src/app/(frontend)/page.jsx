import { fetchCollection } from '@/lib/fetchWithFallback'
import { HeroSection } from '@/components/sections/HeroSection'
import { ValuePropositions } from '@/components/sections/ValuePropositions'
import { ProductsShowcase } from '@/components/sections/ProductsShowcase'
import { ServicesOverview } from '@/components/sections/ServicesOverview'
import { IndustrySectors } from '@/components/sections/IndustrySectors'
import { StatisticsBar } from '@/components/sections/StatisticsBar'
import { CaseStudies } from '@/components/sections/CaseStudies'
import { Testimonials } from '@/components/sections/Testimonials'
import { BrandPartners } from '@/components/sections/BrandPartners'
import { LatestInsights } from '@/components/sections/LatestInsights'
import { BottomCTA } from '@/components/sections/BottomCTA'

const fallbackProducts = [
  {
    name: 'Office Printing Solutions',
    description: 'Smart multifunction printers, laser printers, and all-in-one devices from Ricoh, HP, and Canon — engineered to power the modern Bangladeshi office with speed, reliability, and cost efficiency.',
    count: '30+ Products',
    href: '/products/office-printing-solutions',
    icon: 'Printer',
    color: '#2563eb',
  },
  {
    name: 'Digital Production Press',
    description: 'High-volume digital production presses from Ricoh and AGFA — delivering commercial-grade print quality, speed, and versatility for print service providers, publishers, and in-plant print operations.',
    count: '10+ Products',
    href: '/products/digital-production-press',
    icon: 'Factory',
    color: '#dc2626',
  },
  {
    name: 'Wide-Format & Large-Format Printing',
    description: 'Roland and Canon wide-format printers and plotters for signage, banners, vehicle wraps, architectural drawings, and retail display — bringing large-scale print capabilities to your business.',
    count: '15+ Products',
    href: '/products/wide-format-large-format',
    icon: 'Maximize',
    color: '#16a34a',
  },
  {
    name: 'Barcode & Label Solutions',
    description: 'Industrial and commercial barcode label printers, scanners, and mobile computers from Zebra, Honeywell, TSC, and Gainscha — the backbone of Bangladesh\'s retail, logistics, and manufacturing sectors.',
    count: '25+ Products',
    href: '/products/barcode-label-solutions',
    icon: 'Barcode',
    color: '#ea580c',
  },
  {
    name: 'Pre-Press Solutions',
    description: 'Professional pre-press equipment from Duplo, AGFA, Cron, and Scodix — covering plate-making, proofing, finishing, and UV coating solutions for commercial print houses and packaging producers.',
    count: '8+ Products',
    href: '/products/pre-press-solutions',
    icon: 'Palette',
    color: '#9333ea',
  },
  {
    name: 'Print Management Software',
    description: 'Intelligent print management and document workflow software that gives your organisation full visibility and control over your print environment — reducing costs, waste, and administrative overhead.',
    count: '5+ Solutions',
    href: '/products/print-management-software',
    icon: 'Code2',
    color: '#0d9488',
  },
]

const fallbackPartners = [
  { name: 'Ricoh', country: 'Japan' },
  { name: 'HP', country: 'USA' },
  { name: 'Zebra', country: 'USA' },
  { name: 'Canon', country: 'Japan' },
  { name: 'Honeywell', country: 'USA' },
  { name: 'Duplo', country: 'Japan' },
  { name: 'AGFA', country: 'Belgium' },
  { name: 'Cron', country: 'China' },
  { name: 'Scodix', country: 'Israel' },
  { name: 'Roland DG', country: 'Japan' },
  { name: 'TSC', country: 'Taiwan' },
  { name: 'Gainscha', country: 'China' },
]

const fallbackPosts = [
  {
    category: 'Managed Print Services',
    title: 'The True Cost of Unmanaged Printing: What Every Bangladeshi Business Needs to Know',
    excerpt: 'Most organisations underestimate what they actually spend on printing. When you factor in paper, toner, maintenance, IT support time, and device downtime, the real cost can be two to three times higher than the invoice from your printer supplier.',
    date: '15 October 2026',
    readTime: '6 min read',
    slug: 'true-cost-unmanaged-printing',
    color: '#2563eb',
  },
  {
    category: 'Barcode & Label Solutions',
    title: 'How Bangladesh\'s RMG Sector is Eliminating Barcode Errors with Modern Label Printing Technology',
    excerpt: 'For Bangladesh\'s readymade garment industry, a single barcode error on a shipment carton can trigger costly buyer chargebacks. This article examines how leading garment factories are leveraging Zebra and TSC industrial barcode printers to achieve near-zero labelling error rates.',
    date: '22 October 2026',
    readTime: '5 min read',
    slug: 'rmg-barcode-labelling-solutions',
    color: '#ea580c',
  },
  {
    category: 'Wide-Format Printing',
    title: 'Wide-Format Printing in Bangladesh: Choosing the Right Plotter for Your Sign Shop or Agency',
    excerpt: 'The wide-format printing market in Bangladesh is growing rapidly, driven by demand from advertising agencies, sign shops, retail brands, and the construction industry. This practical buyer\'s guide covers the key considerations to help you make the right investment decision.',
    date: '05 November 2026',
    readTime: '7 min read',
    slug: 'wide-format-printer-buyer-guide-bangladesh',
    color: '#16a34a',
  },
]

export default async function HomePage() {
  const [products, partners, posts] = await Promise.all([
    fetchCollection('products', {
      sort: 'order',
      where: { featured: { equals: true } },
      fallbackData: fallbackProducts,
    }),
    fetchCollection('partners', { sort: 'order', fallbackData: fallbackPartners }),
    fetchCollection('posts', { sort: '-publishedDate', fallbackData: fallbackPosts }),
  ])

  return (
    <>
      <HeroSection />
      <ValuePropositions />
      <ProductsShowcase products={products} />
      <ServicesOverview />
      <IndustrySectors />
      <StatisticsBar />
      <CaseStudies />
      <Testimonials />
      <BrandPartners partners={partners} />
      <LatestInsights posts={posts} />
      <BottomCTA />
    </>
  )
}
