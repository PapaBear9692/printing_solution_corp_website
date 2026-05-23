const API_BASE = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
const FETCH_TIMEOUT = 3000

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT)
  try {
    const res = await fetch(url, { ...options, signal: controller.signal })
    clearTimeout(timeout)
    return res
  } catch (err) {
    clearTimeout(timeout)
    throw err
  }
}

export async function fetchCollection(collection, options = {}) {
  const {
    limit = 100,
    sort = 'order',
    where = {},
    fallbackData = [],
    depth = 0,
  } = options

  // During static build, Payload API isn't reachable on localhost — skip fetch
  // to avoid Node.js connection hangs that timeout the build workers.
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return fallbackData
  }

  try {
    const params = new URLSearchParams()
    params.set('limit', String(limit))
    params.set('depth', String(depth))
    if (sort) params.set('sort', sort)
    if (Object.keys(where).length) params.set('where', JSON.stringify(where))

    const res = await fetchWithTimeout(`${API_BASE}/api/${collection}?${params.toString()}`, {
      next: { revalidate: 60 },
    })

    if (!res.ok) {
      console.warn(`[fetchWithFallback] ${collection} returned ${res.status}, using fallback.`)
      return fallbackData
    }

    const json = await res.json()
    const docs = json?.docs || []

    if (docs.length === 0) {
      return fallbackData
    }

    return docs
  } catch (err) {
    console.warn(`[fetchWithFallback] ${collection} fetch failed:`, err.message)
    return fallbackData
  }
}

export async function fetchGlobal(slug, options = {}) {
  const { fallbackData = null, depth = 0 } = options

  // During static build, Payload API isn't reachable on localhost — skip fetch
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return fallbackData
  }

  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/globals/${slug}?depth=${depth}`, {
      next: { revalidate: 60 },
    })

    if (!res.ok) {
      console.warn(`[fetchWithFallback] global ${slug} returned ${res.status}, using fallback.`)
      return fallbackData
    }

    const json = await res.json()
    return json || fallbackData
  } catch (err) {
    console.warn(`[fetchWithFallback] global ${slug} fetch failed:`, err.message)
    return fallbackData
  }
}
