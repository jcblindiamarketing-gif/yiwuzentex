// sanity/schemaTypes/fields/seoIndexField.js
// Yoast-style "Search Engine Visibility" option. Add it to any document type.
import { defineField } from 'sanity'

export const seoIndexField = defineField({
  name: 'seoIndex',
  title: 'Search Engine Visibility',
  type: 'string',
  description:
    'Index: page shows in Google and stays in the sitemap. Noindex: page is hidden from Google and removed from the sitemap.',
  options: {
    list: [
      { title: 'Index (show in search results)', value: 'index' },
      { title: 'Noindex (hide from search results)', value: 'noindex' },
    ],
    layout: 'radio',
  },
  initialValue: 'index',
})