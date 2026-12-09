import { defineType, defineField } from 'sanity'
import { seoIndexField } from './fields/seoIndexField'

export const siteSeoType = defineType({
  name: 'siteSeo',
  title: 'Site Page SEO',
  type: 'document',

  fields: [
    defineField({
      name: 'pageName',
      title: 'Page Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'pageKey',
      title: 'Page Key',
      type: 'string',
      description: 'Choose the website page this SEO entry controls.',
      options: {
        list: [
          { title: 'Home (/)', value: 'home' },
          { title: 'About Us (/about-us)', value: 'about-us' },
          { title: 'Contact Us (/contact-us)', value: 'contact-us' },
          { title: 'Supply Chain Management (/services/supply-chain-management)', value: 'supply-chain-management' },
          { title: 'Products Segment (/product-segment)', value: 'product-segment' },
          { title: 'Product Catalogues (/product-catalogues)', value: 'product-catalogues' },
          { title: 'Exhibition (/exhibition)', value: 'exhibition' },
          { title: 'Blogs (/blogs)', value: 'blogs' },
        ],
      },
      validation: (Rule) =>
        Rule.required().regex(/^[a-z0-9-]+$/).error(
          'Use lowercase letters, numbers, and hyphens only.'
        ),
    }),

    defineField({
      name: 'metaTitle',
      title: 'SEO Meta Title',
      type: 'string',
      validation: (Rule) =>
        Rule.max(60).warning('Aim for 50–60 characters.'),
    }),

    defineField({
      name: 'metaDescription',
      title: 'SEO Meta Description',
      type: 'text',
      rows: 3,
      validation: (Rule) =>
        Rule.max(160).warning('Aim for 150–160 characters.'),
    }),

    // NEW: Index / Noindex (like Yoast)
    seoIndexField,

    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Optional. Leave blank to use the default page URL.',
    }),

    defineField({
      name: 'socialImage',
      title: 'Social Sharing Image',
      type: 'image',
      options: { hotspot: true },
    }),
  ],

  preview: {
    select: {
      title: 'pageName',
      subtitle: 'pageKey',
      seoIndex: 'seoIndex',
    },
    prepare({ title, subtitle, seoIndex }) {
      const key = subtitle || 'No page key'
      return {
        title: title || 'Untitled page',
        subtitle: seoIndex === 'noindex' ? `🚫 NOINDEX · ${key}` : key,
      }
    },
  },
})