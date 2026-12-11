import { defineType, defineField } from 'sanity'
import { LinkIcon } from '@sanity/icons'

// Turns "https://yiwuzentrex.com/old-page/?x=1" or "old-page/" into "/old-page"
export function normalizePath(value) {
  if (!value) return ''
  let v = String(value).trim()
  if (/^https?:\/\//i.test(v)) {
    try { v = new URL(v).pathname } catch { /* keep as typed */ }
  }
  v = v.split('?')[0].split('#')[0]
  if (!v.startsWith('/')) v = '/' + v
  if (v.length > 1) v = v.replace(/\/+$/, '')
  return v.toLowerCase()
}

const CODES = [
  { title: '301 – Permanent (recommended for SEO)', value: '301' },
  { title: '308 – Permanent (keeps form method)', value: '308' },
  { title: '302 – Temporary', value: '302' },
  { title: '307 – Temporary (keeps form method)', value: '307' },
  { title: '410 – Gone (page deleted, no target)', value: '410' },
]

export const redirectType = defineType({
  name: 'redirect',
  title: 'Redirect',
  type: 'document',
  icon: LinkIcon,

  initialValue: { statusCode: '301', enabled: true },

  fields: [
    defineField({
      name: 'source',
      title: 'Source URL (old URL)',
      type: 'string',
      description:
        'The old path, e.g. /old-blog-post. A full URL also works; only the path is used.',
      validation: (Rule) =>
        Rule.required().custom(async (value, context) => {
          if (!value) return true
          const path = normalizePath(value)
          if (path === '/') return 'The homepage cannot be redirected.'
          if (path.startsWith('/studio') || path.startsWith('/api') || path.startsWith('/_next')) {
            return 'This path is reserved and cannot be redirected.'
          }
          // No two redirects for the same source
          const id = (context.document?._id || '').replace(/^drafts\./, '')
          const client = context.getClient({ apiVersion: '2025-04-08' })
          const others = await client.fetch(
            `*[_type == "redirect" && !(_id in [$id, $draft]) && defined(source)].source`,
            { id, draft: `drafts.${id}` }
          )
          if (others.some((s) => normalizePath(s) === path)) {
            return 'A redirect for this source already exists.'
          }
          return true
        }),
    }),

    defineField({
      name: 'statusCode',
      title: 'Redirect Type',
      type: 'string',
      options: { list: CODES, layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'destination',
      title: 'Target URL (new URL)',
      type: 'string',
      description:
        'Where visitors should go, e.g. /blogs/new-post or https://example.com/page. Not needed for 410.',
      hidden: ({ document }) => document?.statusCode === '410',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const code = context.document?.statusCode
          if (code === '410') return true
          if (!value) return 'Target URL is required for 301, 308, 302 and 307.'
          const v = String(value).trim()
          if (!v.startsWith('/') && !/^https?:\/\//i.test(v)) {
            return 'Start with "/" (same site) or "https://" (another site).'
          }
          const src = normalizePath(context.document?.source)
          const isSameSite = v.startsWith('/') || /^https?:\/\/(www\.)?yiwuzentrex\.com/i.test(v)
          if (src && isSameSite && normalizePath(v) === src) {
            return 'Target URL cannot be the same as the source URL (redirect loop).'
          }
          return true
        }),
    }),

    defineField({
      name: 'enabled',
      title: 'Active',
      type: 'boolean',
      description: 'Turn off to pause this redirect without deleting it.',
    }),

    defineField({
      name: 'note',
      title: 'Note (optional)',
      type: 'string',
      description: 'Why this redirect was added. Only visible here.',
    }),
  ],

  preview: {
    select: { source: 'source', destination: 'destination', code: 'statusCode', enabled: 'enabled' },
    prepare({ source, destination, code, enabled }) {
      return {
        title: source || '(no source)',
        subtitle: `${enabled === false ? '⏸ Paused · ' : ''}${code || ''} → ${code === '410' ? 'Gone' : destination || '(no target)'}`,
      }
    },
  },

  orderings: [
    { title: 'Source A–Z', name: 'sourceAsc', by: [{ field: 'source', direction: 'asc' }] },
  ],
})