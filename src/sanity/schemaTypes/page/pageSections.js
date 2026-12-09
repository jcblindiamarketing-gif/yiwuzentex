import { defineType, defineField, defineArrayMember } from 'sanity'
import {
  ImageIcon,
  DocumentTextIcon,
  BlockContentIcon,
  ThListIcon,
  EnvelopeIcon,
  EarthGlobeIcon,
  BookIcon,
  ImagesIcon,
  LaunchIcon,
  InfoOutlineIcon,
  PackageIcon,
} from '@sanity/icons'

/*
 * Page builder sections.
 * Every section mirrors a section design that already exists on the website,
 * so content edited here renders with the exact same look.
 */

const imageField = (name = 'image', title = 'Image') =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alt Text',
        type: 'string',
        description: 'Describe the image (important for SEO and accessibility).',
      }),
    ],
  })

const preview = (fallbackTitle, titleField = 'heading', media = 'image') => ({
  select: { title: titleField, media },
  prepare: ({ title, media }) => ({
    title: title || fallbackTitle,
    subtitle: fallbackTitle,
    media,
  }),
})

// ---------- Generic sections (usable on any page) ----------

export const heroBannerSection = defineType({
  name: 'heroBannerSection',
  title: 'Page Banner (image + title)',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({ name: 'title', title: 'Banner Title (H1)', type: 'string' }),
    imageField('image', 'Banner Image'),
    defineField({
      name: 'titleSize',
      title: 'Title Size',
      type: 'string',
      options: {
        list: [
          { title: 'Large (About / Contact style)', value: 'large' },
          { title: 'Medium (Services style)', value: 'medium' },
        ],
        layout: 'radio',
      },
      initialValue: 'large',
    }),
    defineField({
      name: 'showBreadcrumb',
      title: 'Show Breadcrumb',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: preview('Page Banner', 'title'),
})

export const introTextSection = defineType({
  name: 'introTextSection',
  title: 'Intro Text (heading + paragraph)',
  type: 'object',
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 5 }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Narrow & centered (Contact style)', value: 'narrow' },
          { title: 'Wide, text left (Services style)', value: 'wide' },
        ],
        layout: 'radio',
      },
      initialValue: 'narrow',
    }),
  ],
  preview: preview('Intro Text', 'heading', ''),
})

export const imageTextSection = defineType({
  name: 'imageTextSection',
  title: 'Image + Text',
  type: 'object',
  icon: ImagesIcon,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 6 }),
    imageField(),
    defineField({
      name: 'imagePosition',
      title: 'Image Position',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'left',
    }),
    defineField({
      name: 'grayBackground',
      title: 'Light Gray Background',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: preview('Image + Text'),
})

export const splitIntroSection = defineType({
  name: 'splitIntroSection',
  title: 'Heading Left + Paragraphs Right',
  type: 'object',
  icon: BlockContentIcon,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      description: 'Each new line becomes a line break on desktop.',
    }),
    defineField({
      name: 'paragraphs',
      title: 'Paragraphs',
      type: 'array',
      of: [defineArrayMember({ type: 'text', rows: 4 })],
    }),
  ],
  preview: preview('Heading + Paragraphs', 'heading', ''),
})

export const imageStatementSection = defineType({
  name: 'imageStatementSection',
  title: 'Image + Statement (Vision style)',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [
    imageField(),
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'statement', title: 'Statement', type: 'text', rows: 3 }),
  ],
  preview: preview('Image + Statement'),
})

export const featureGridSection = defineType({
  name: 'featureGridSection',
  title: 'Feature Cards Grid',
  type: 'object',
  icon: ThListIcon,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({
      name: 'items',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featureItem',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  { title: 'Handshake', value: 'handshake' },
                  { title: 'Warning', value: 'warning' },
                  { title: 'Shipping', value: 'shipping' },
                  { title: 'Gears', value: 'cogs' },
                  { title: 'Check', value: 'check' },
                  { title: 'Globe', value: 'globe' },
                  { title: 'Box', value: 'box' },
                  { title: 'Star', value: 'star' },
                ],
              },
              initialValue: 'check',
            }),
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        }),
      ],
    }),
  ],
  preview: preview('Feature Cards Grid', 'heading', ''),
})

export const richTextSection = defineType({
  name: 'richTextSection',
  title: 'Rich Text / Content',
  type: 'object',
  icon: BlockContentIcon,
  fields: [
    defineField({ name: 'heading', title: 'Heading (optional)', type: 'string' }),
    defineField({ name: 'body', title: 'Content', type: 'blockContent' }),
  ],
  preview: preview('Rich Text', 'heading', ''),
})

export const ctaSection = defineType({
  name: 'ctaSection',
  title: 'Call To Action',
  type: 'object',
  icon: LaunchIcon,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 3 }),
    defineField({ name: 'buttonLabel', title: 'Button Label', type: 'string' }),
    defineField({ name: 'buttonLink', title: 'Button Link', type: 'string', description: 'e.g. /contact-us' }),
  ],
  preview: preview('Call To Action', 'heading', ''),
})

export const contactSection = defineType({
  name: 'contactSection',
  title: 'Contact Form + Details',
  type: 'object',
  icon: EnvelopeIcon,
  fields: [
    defineField({ name: 'address', title: 'Office Address', type: 'text', rows: 3 }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'Contact Form + Details' }) },
})

// ---------- Home page sections ----------

export const homeBannerSection = defineType({
  name: 'homeBannerSection',
  title: 'Home Slider',
  type: 'object',
  icon: ImagesIcon,
  description: 'Leave slides empty to use the "Home Page" entry from Site Banners.',
  fields: [
    defineField({
      name: 'slides',
      title: 'Slides',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'slide',
          fields: [
            defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
            defineField({ name: 'ctaUrl', title: 'Link URL', type: 'string' }),
            defineField({ name: 'alt', title: 'Alt Text', type: 'string' }),
          ],
          preview: { select: { title: 'alt', media: 'image' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Home Slider' }) },
})

export const homeAboutSection = defineType({
  name: 'homeAboutSection',
  title: 'Home About (banner heading + image + text)',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    imageField(),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 5 }),
    defineField({ name: 'buttonLabel', title: 'Button Label', type: 'string' }),
    defineField({ name: 'buttonLink', title: 'Button Link', type: 'string' }),
  ],
  preview: preview('Home About'),
})

export const servicesShowcaseSection = defineType({
  name: 'servicesShowcaseSection',
  title: 'Services + Product Segments',
  type: 'object',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'heading', title: 'Services Heading', type: 'string' }),
    defineField({
      name: 'services',
      title: 'Service Cards',
      description: 'The first card is the main (top) card; the rest appear below it.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'serviceCard',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
          ],
          preview: { select: { title: 'title', media: 'image' } },
        }),
      ],
    }),
    defineField({ name: 'segmentsHeading', title: 'Product Segment Heading', type: 'string' }),
    defineField({
      name: 'segmentsText',
      title: 'Product Segment Text',
      type: 'text',
      rows: 4,
      description: 'Segment cards are loaded automatically from Product Categories.',
    }),
  ],
  preview: preview('Services + Product Segments', 'heading', ''),
})

export const worldMapSection = defineType({
  name: 'worldMapSection',
  title: 'World Map',
  type: 'object',
  icon: EarthGlobeIcon,
  fields: [defineField({ name: 'heading', title: 'Heading', type: 'string' })],
  preview: preview('World Map', 'heading', ''),
})

export const recentArticlesSection = defineType({
  name: 'recentArticlesSection',
  title: 'Recent Articles',
  type: 'object',
  icon: BookIcon,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({
      name: 'count',
      title: 'Number of Articles',
      type: 'number',
      initialValue: 3,
      validation: (Rule) => Rule.min(1).max(12),
    }),
    defineField({ name: 'buttonLabel', title: 'Button Label', type: 'string' }),
  ],
  preview: preview('Recent Articles', 'heading', ''),
})

export const pageSectionTypes = [
  heroBannerSection,
  introTextSection,
  imageTextSection,
  splitIntroSection,
  imageStatementSection,
  featureGridSection,
  richTextSection,
  ctaSection,
  contactSection,
  homeBannerSection,
  homeAboutSection,
  servicesShowcaseSection,
  worldMapSection,
  recentArticlesSection,
]
