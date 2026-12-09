import { defineType, defineField, defineArrayMember } from 'sanity'
import { DocumentsIcon, SearchIcon, ComposeIcon, CogIcon } from '@sanity/icons'
import { pageSectionTypes } from './pageSections'

// Website pages that already exist in code. A "Page" document linked to one of
// these controls its sections and SEO.
export const SYSTEM_PAGES = [
  { title: 'Home (/)', value: 'home' },
  { title: 'About Us (/about-us)', value: 'about-us' },
  { title: 'Contact Us (/contact-us)', value: 'contact-us' },
  { title: 'Supply Chain Management (/services/supply-chain-management)', value: 'supply-chain-management' },
  { title: 'Products Segment (/product-segment) – SEO only', value: 'product-segment' },
  { title: 'Product Catalogues (/product-catalogues) – SEO only', value: 'product-catalogues' },
  { title: 'Exhibition (/exhibition) – SEO only', value: 'exhibition' },
  { title: 'Blogs (/blogs) – SEO only', value: 'blogs' },
]

// URLs already used by the website; custom pages cannot take them.
export const RESERVED_SLUGS = [
  'home', 'about-us', 'contact-us', 'services', 'blogs', 'blog-category',
  'exhibition', 'product-segment', 'product-catalogues', 'products', 'studio', 'api',
  'sitemap.xml', 'robots.txt',
]

const isCustom = (doc) => doc?.pageType !== 'system'

export const pageType = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  icon: DocumentsIcon,
  groups: [
    { name: 'content', title: 'Content', icon: ComposeIcon, default: true },
    { name: 'seo', title: 'SEO', icon: SearchIcon },
    { name: 'settings', title: 'Settings', icon: CogIcon },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      group: ['content', 'settings'],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'pageType',
      title: 'Page Type',
      type: 'string',
      group: 'settings',
      options: {
        list: [
          { title: 'New page (custom URL)', value: 'custom' },
          { title: 'Existing website page', value: 'system' },
        ],
        layout: 'radio',
      },
      initialValue: 'custom',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'pageKey',
      title: 'Website Page',
      type: 'string',
      group: 'settings',
      description: 'Which existing page this document controls.',
      options: { list: SYSTEM_PAGES },
      hidden: ({ document }) => isCustom(document),
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          if (isCustom(context.document)) return true
          if (!value) return 'Choose the website page.'
          const id = context.document._id.replace(/^drafts\./, '')
          const client = context.getClient({ apiVersion: '2025-04-08' })
          const count = await client.fetch(
            'count(*[_type == "page" && pageKey == $value && !(_id in [$id, $draft])])',
            { value, id, draft: `drafts.${id}` }
          )
          return count > 0 ? 'Another Page document already controls this page.' : true
        }),
    }),

    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: ['content', 'settings'],
      description: 'The page will be available at /your-slug',
      options: { source: 'title', maxLength: 96 },
      hidden: ({ document }) => !isCustom(document),
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (!isCustom(context.document)) return true
          const slug = value?.current
          if (!slug) return 'A URL slug is required.'
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
            return 'Use lowercase letters, numbers and hyphens only.'
          if (RESERVED_SLUGS.includes(slug)) return `"${slug}" is already used by the website.`
          return true
        }),
    }),

    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      description:
        'Add, edit and reorder the sections of this page. For an existing website page, leave this empty to keep the current built-in content.',
      of: pageSectionTypes.map((t) => defineArrayMember({ type: t.name })),
      hidden: ({ document }) =>
        document?.pageType === 'system' &&
        ['product-segment', 'product-catalogues', 'exhibition', 'blogs'].includes(document?.pageKey),
    }),

    // ---------- SEO ----------
    defineField({
      name: 'metaTitle',
      title: 'SEO Meta Title',
      type: 'string',
      group: 'seo',
      description: 'Shown in Google results and the browser tab. Leave blank to use the page title.',
      validation: (Rule) => Rule.max(60).warning('Aim for 50–60 characters.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'SEO Meta Description',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (Rule) => Rule.max(160).warning('Aim for 150–160 characters.'),
    }),
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      group: 'seo',
      description: 'Optional. Leave blank to use the page URL.',
    }),
    defineField({
      name: 'socialImage',
      title: 'Social Sharing Image',
      type: 'image',
      group: 'seo',
      description: 'Recommended 1200 × 630 px.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'noIndex',
      title: 'No Index',
      type: 'boolean',
      group: 'seo',
      description: 'Hide this page from search engines (also removed from the sitemap).',
      initialValue: false,
    }),
    defineField({
      name: 'noFollow',
      title: 'No Follow',
      type: 'boolean',
      group: 'seo',
      description: 'Tell search engines not to follow links on this page.',
      initialValue: false,
    }),
  ],

  preview: {
    select: { title: 'title', pageType: 'pageType', pageKey: 'pageKey', slug: 'slug.current', noIndex: 'noIndex' },
    prepare({ title, pageType, pageKey, slug, noIndex }) {
      const systemUrl = { home: '/', 'supply-chain-management': '/services/supply-chain-management' }
      const url = pageType === 'system' ? systemUrl[pageKey] || `/${pageKey || ''}` : `/${slug || ''}`
      return {
        title: title || 'Untitled page',
        subtitle: `${url}${noIndex ? '  ·  noindex' : ''}`,
      }
    },
  },
})
