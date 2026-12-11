import { NextResponse } from 'next/server'
import { apiVersion, dataset, projectId } from '@/sanity/env'

// Redirects come from Sanity Studio → Redirects.
// They are kept in memory for 60 seconds, so a new or changed redirect
// goes live within about 1–2 minutes, without a new deploy.
const CACHE_MS = 60 * 1000
let cache = { map: null, at: 0 }

function normalizePath(value) {
  if (!value) return ''
  let v = String(value).trim()
  if (/^https?:\/\//i.test(v)) {
    try { v = new URL(v).pathname } catch { /* keep as typed */ }
  }
  v = v.split('?')[0].split('#')[0]
  try { v = decodeURI(v) } catch { /* keep as typed */ }
  if (!v.startsWith('/')) v = '/' + v
  if (v.length > 1) v = v.replace(/\/+$/, '')
  return v.toLowerCase()
}

async function getRedirects() {
  if (cache.map && Date.now() - cache.at < CACHE_MS) return cache.map

  const query = `*[_type == "redirect" && enabled != false && defined(source) && defined(statusCode)]{source, destination, statusCode}`
  const url =
    `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}` +
    `?query=${encodeURIComponent(query)}&perspective=published`

  try {
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) throw new Error(`Sanity ${res.status}`)
    const { result = [] } = await res.json()
    const map = new Map()
    for (const r of result) {
      const key = normalizePath(r.source)
      if (key && key !== '/' && !map.has(key)) map.set(key, r)
    }
    cache = { map, at: Date.now() }
  } catch (err) {
    // If Sanity is unreachable, keep using the last list (or none) so the site never breaks
    console.error('Redirects fetch failed:', err)
    cache = { map: cache.map || new Map(), at: Date.now() }
  }
  return cache.map
}

const GONE_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page removed | Yiwu Zentrex</title></head><body style="font-family:system-ui,sans-serif;text-align:center;padding:80px 20px;color:#1f2937"><h1 style="font-size:28px">This page has been removed</h1><p>The page you are looking for is no longer available.</p><p><a href="/" style="color:#0f766e">Go to the homepage</a></p></body></html>`

export async function middleware(request) {
  const path = normalizePath(request.nextUrl.pathname)
  const redirects = await getRedirects()
  const rule = redirects.get(path)
  if (!rule) return NextResponse.next()

  const code = parseInt(rule.statusCode, 10)

  if (code === 410) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    })
  }

  if (![301, 302, 307, 308].includes(code) || !rule.destination) return NextResponse.next()

  let target
  try {
    target = new URL(String(rule.destination).trim(), request.url)
  } catch {
    return NextResponse.next()
  }

  // Safety: never redirect a page to itself
  if (target.host === request.nextUrl.host && normalizePath(target.pathname) === path) {
    return NextResponse.next()
  }

  // Keep tracking parameters (utm etc.) if the target has none of its own
  if (!target.search && request.nextUrl.search) target.search = request.nextUrl.search

  return NextResponse.redirect(target, code)
}

export const config = {
  // Skip Studio, API routes, Next.js files, sitemaps/robots and static files (images, css, js…)
  matcher: [
    '/((?!studio|api|_next|favicon\\.ico|robots\\.txt|.*sitemap.*\\.xml|.*\\.[a-zA-Z0-9]+$).*)',
  ],
}