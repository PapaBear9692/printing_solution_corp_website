import { fallbackCategories, fallbackProducts } from '../src/lib/productFallbackData.js'

const API_BASE = process.env.PAYLOAD_SEED_URL || 'http://localhost:3000'
const API_KEY = process.env.PAYLOAD_API_KEY || ''

async function fetchJson(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY ? { Authorization: `JWT ${API_KEY}` } : {}),
      ...options.headers,
    },
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`${path} returned ${res.status}: ${text.slice(0, 200)}`)
  }
  return res.json()
}

async function seedCategories() {
  console.log(`Seeding ${fallbackCategories.length} categories...`)
  const categoryMap = new Map() // slug -> id

  for (const cat of fallbackCategories) {
    try {
      // Check if exists
      const existing = await fetchJson(`/api/product-categories?where[slug][equals]=${encodeURIComponent(cat.slug)}`)
      if (existing.docs.length > 0) {
        const id = existing.docs[0].id
        // Update
        await fetchJson(`/api/product-categories/${id}`, {
          method: 'PATCH',
          body: JSON.stringify(cat),
        })
        categoryMap.set(cat.slug, id)
        console.log(`  Updated category: ${cat.name}`)
      } else {
        // Create
        const created = await fetchJson('/api/product-categories', {
          method: 'POST',
          body: JSON.stringify(cat),
        })
        categoryMap.set(cat.slug, created.doc.id)
        console.log(`  Created category: ${cat.name}`)
      }
    } catch (err) {
      console.warn(`  Failed to seed category ${cat.name}:`, err.message)
    }
  }

  return categoryMap
}

async function seedProducts(categoryMap) {
  console.log(`Seeding ${fallbackProducts.length} products...`)

  for (const product of fallbackProducts) {
    const categoryId = categoryMap.get(product.categorySlug)
    if (!categoryId) {
      console.warn(`  Skipping ${product.name} — category ${product.categorySlug} not found`)
      continue
    }

    const payload = {
      ...product,
      category: categoryId,
    }
    delete payload.categorySlug

    try {
      const existing = await fetchJson(`/api/products?where[slug][equals]=${encodeURIComponent(product.slug)}`)
      if (existing.docs.length > 0) {
        const id = existing.docs[0].id
        await fetchJson(`/api/products/${id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        })
        console.log(`  Updated product: ${product.name}`)
      } else {
        await fetchJson('/api/products', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
        console.log(`  Created product: ${product.name}`)
      }
    } catch (err) {
      console.warn(`  Failed to seed product ${product.name}:`, err.message)
    }
  }
}

async function main() {
  console.log('Starting product seed...')
  console.log(`API Base: ${API_BASE}`)

  const categoryMap = await seedCategories()
  await seedProducts(categoryMap)

  console.log('Seed complete.')
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
