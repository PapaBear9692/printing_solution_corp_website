import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const productsDir = path.join(rootDir, 'ref_docs', 'pages', '03-products')
const outputFile = path.join(rootDir, 'src', 'lib', 'productFallbackData.js')

const categoryMap = {
  'office-printing': 'Office Printing Solutions',
  'barcode-label': 'Barcode & Label Solutions',
  'wide-format': 'Wide-Format & Large-Format Solutions',
  'digital-production-press': 'Digital Production Press',
  'prepress': 'Pre-Press Solutions',
  'print-software': 'Print Management Software',
}

const categorySlugFromDir = {
  'office-printing': 'office-printing',
  'barcode-label': 'barcode-label',
  'wide-format': 'wide-format',
  'digital-production-press': 'digital-production-press',
  'prepress': 'prepress',
  'print-software': 'print-software',
}

function parseMarkdown(content) {
  const sections = {}
  let currentSection = null
  let currentLines = []

  for (const line of content.split('\n')) {
    const sectionMatch = line.match(/^##\s+(.+)$/)
    if (sectionMatch) {
      if (currentSection) {
        sections[currentSection] = currentLines.join('\n').trim()
      }
      currentSection = sectionMatch[1].trim().toLowerCase()
      currentLines = []
    } else {
      currentLines.push(line)
    }
  }
  if (currentSection) {
    sections[currentSection] = currentLines.join('\n').trim()
  }
  return sections
}

function extractMetadata(sections) {
  const metaText = sections['page metadata'] || ''
  const meta = {}
  for (const line of metaText.split('\n')) {
    const match = line.match(/^-\s*\*\*(.+?)\*\*:\s*(.+)$/)
    if (match) {
      const key = match[1].toLowerCase().replace(/[\s:]+/g, '')
      meta[key] = match[2].trim()
    }
  }
  return meta
}

function extractHero(sections) {
  const heroText = sections['hero section'] || ''
  const hero = {}
  for (const line of heroText.split('\n')) {
    const match = line.match(/^-\s*(.+?)\s*:\s*(.+)$/)
    if (match) {
      const key = match[1].toLowerCase().replace(/[^a-z]/g, '')
      hero[key] = match[2].trim()
    }
  }
  return hero
}

function extractKeyFeatures(sections) {
  const text = sections['key features'] || ''
  const features = []
  for (const line of text.split('\n')) {
    const match = line.match(/^-\s+\*\*(.+?)\*\*\s*[:\-]?\s*(.*)$/)
    if (match) {
      features.push(`${match[1]}: ${match[2]}`.replace(/:\s*$/, ''))
    } else if (line.startsWith('- ')) {
      features.push(line.slice(2).trim())
    }
  }
  return features
}

function extractSpecifications(sections) {
  const text = sections['technical specifications'] || ''
  const specs = []
  const lines = text.split('\n')
  let inTable = false
  for (const line of lines) {
    if (line.includes('|') && line.includes('---')) {
      inTable = true
      continue
    }
    if (inTable && line.includes('|')) {
      const parts = line.split('|').map(s => s.trim()).filter(Boolean)
      if (parts.length >= 2 && !parts[0].toLowerCase().includes('specification')) {
        specs.push({ label: parts[0], value: parts[1] })
      }
    }
  }
  return specs
}

function extractParagraphs(text) {
  return text
    .split('\n\n')
    .map(p => p.trim())
    .filter(p => p.length > 0 && !p.startsWith('-') && !p.startsWith('|'))
}

function parseProductFile(filePath, categoryDir) {
  const content = fs.readFileSync(filePath, 'utf-8')
  const sections = parseMarkdown(content)
  const meta = extractMetadata(sections)
  const hero = extractHero(sections)

  const basename = path.basename(filePath, '_content.md')
  // prod_{prefix}_{slug}_content.md
  const slugMatch = basename.match(/^prod_[^_]+_(.+)$/)
  const slug = slugMatch ? slugMatch[1] : basename

  const categorySlug = categorySlugFromDir[categoryDir] || categoryDir
  const categoryName = categoryMap[categorySlug] || categorySlug

  const brandRaw = hero.brand || meta.brand || ''
  const brand = brandRaw.split(/\s*[\(\/]/)[0].trim()

  const shortDesc = hero.shortdescription || ''

  return {
    name: hero.productfullname || meta.h1 || '',
    slug,
    brand,
    category: categoryName,
    categorySlug,
    subCategory: hero.category || '',
    shortDescription: shortDesc,
    description: shortDesc,
    keyFeatures: extractKeyFeatures(sections),
    specifications: extractSpecifications(sections),
    overview: sections['product overview'] || '',
    useCases: sections['use cases & applications (bangladesh focus)'] || sections['use cases & applications'] || '',
    whyChoose: sections['why choose from spsl'] || sections['why choose the'] || '',
    compatibleMedia: sections['compatible media & consumables'] || sections['compatible consumables & accessories'] || '',
    relatedProducts: [],
    featured: false,
    published: true,
    order: 0,
    metaTitle: meta.titletag || '',
    metaDescription: meta.metadescription || '',
  }
}

function parseCategoryFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8')
  const sections = parseMarkdown(content)
  const meta = extractMetadata(sections)

  const basename = path.basename(filePath).replace(/_content\.md$/, '')
  // products_barcode_label_category -> barcode-label
  const slugMatch = basename.match(/^products_(.+)_category$/)
  const slug = slugMatch ? slugMatch[1].replace(/_/g, '-') : basename.replace(/^products_/, '')

  const categorySlug = slug === 'hub' ? '' : slug

  // Extract brand names from Featured Brands section
  const brands = []
  const brandsText = sections['featured brands section'] || ''
  for (const line of brandsText.split('\n')) {
    const match = line.match(/^###\s+Brand\s+\d+:\s*(.+)$/)
    if (match) {
      brands.push(match[1].trim())
    }
  }

  // Parse hero heading/subheading from category files
  const heroText = sections['hero section'] || ''
  const heroHeadingMatch = heroText.match(/###\s*Heading\s*\n+([^\n#]+)/)
  const heroSubheadingMatch = heroText.match(/###\s*Subheading\s*\n+([^\n#]+)/)

  // Extract intro paragraph (skip the "### Section Heading" line)
  const introRaw = sections['category intro'] || ''
  const introLines = introRaw.split('\n').filter(l => {
    const trimmed = l.trim()
    return trimmed.length > 0 && !trimmed.startsWith('#')
  })
  // First line is usually the section heading, rest is the paragraph
  const introBody = introLines.slice(1).join('\n').trim()

  // Extract product count from Product Grid Filter Instructions or metadata
  const filterText = sections['product grid filter instructions'] || ''
  const productCountMatch = filterText.match(/(\d+\+\s*(Products|Solutions))/)

  return {
    name: meta.h1 ? meta.h1.replace(/ for .+$/, '') : categoryMap[categorySlug] || categorySlug,
    slug: categorySlug,
    description: meta.metadescription || '',
    heroHeading: heroHeadingMatch ? heroHeadingMatch[1].trim() : meta.h1 || '',
    heroSubheading: heroSubheadingMatch ? heroSubheadingMatch[1].trim() : '',
    intro: introBody,
    brands,
    productCount: productCountMatch ? productCountMatch[1] : '',
    order: 0,
  }
}

function main() {
  const products = []
  const categories = []

  // Parse category hub files
  const hubDir = path.join(productsDir, 'hub-categories')
  if (fs.existsSync(hubDir)) {
    for (const file of fs.readdirSync(hubDir)) {
      if (file.endsWith('_category_content.md') && !file.includes('products_hub')) {
        const cat = parseCategoryFile(path.join(hubDir, file))
        if (cat.slug) categories.push(cat)
      }
    }
  }

  // Parse product files
  for (const dir of fs.readdirSync(productsDir)) {
    if (dir === 'hub-categories') continue
    const categoryDir = path.join(productsDir, dir)
    if (!fs.statSync(categoryDir).isDirectory()) continue

    for (const file of fs.readdirSync(categoryDir)) {
      if (file.endsWith('_content.md')) {
        try {
          const product = parseProductFile(path.join(categoryDir, file), dir)
          if (product.name) {
            products.push(product)
          }
        } catch (err) {
          console.warn(`Failed to parse ${file}:`, err.message)
        }
      }
    }
  }

  // Sort products by category then name
  products.sort((a, b) => {
    if (a.categorySlug !== b.categorySlug) {
      return a.categorySlug.localeCompare(b.categorySlug)
    }
    return a.name.localeCompare(b.name)
  })

  // Set order sequentially
  products.forEach((p, i) => { p.order = i })

  // Mark a few products as featured (one per category)
  const featuredByCategory = new Set()
  for (const product of products) {
    if (!featuredByCategory.has(product.categorySlug)) {
      product.featured = true
      featuredByCategory.add(product.categorySlug)
    }
  }

  // Generate JS file
  const js = `// Auto-generated fallback data from ref_docs/pages/03-products/
// Run: node scripts/parseProducts.js

export const fallbackCategories = ${JSON.stringify(categories, null, 2)}

export const fallbackProducts = ${JSON.stringify(products, null, 2)}

export const categoryMap = ${JSON.stringify(categoryMap, null, 2)}

export const categorySlugs = ${JSON.stringify(Object.keys(categoryMap), null, 2)}
`

  fs.writeFileSync(outputFile, js, 'utf-8')
  console.log(`Generated ${outputFile}`)
  console.log(`  Categories: ${categories.length}`)
  console.log(`  Products: ${products.length}`)
}

main()
