import { defineType, defineField, defineArrayMember } from 'sanity'
import { FiFolder } from 'react-icons/fi';
import { seoIndexField } from './fields/seoIndexField'


export const productType = defineType({
    name: 'product',
    title: 'Product',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Product Name',
            type: 'string',
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'name',
            },
        }),

        // NEW: Index / Noindex (like Yoast)
        seoIndexField,

        defineField({
            name: 'category',
            title: 'Category',
            type: 'reference',
            to: [{ type: 'productCategory' }],
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
        }),
        defineField({
            name: 'image',
            title: 'Image',
            type: 'image',
            options: { hotspot: true },
            fields: [
                // NEW: Alt text for the main product image
                defineField({
                    name: 'alt',
                    title: 'Alt Text',
                    type: 'string',
                    description: 'Describe the product image for Google and screen readers.',
                }),
            ],
        }),

        defineField({
            name: 'otherImages',
            title: 'Other Images',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'image',
                    options: { hotspot: true },
                    fields: [
                        defineField({
                            name: 'alt',
                            title: 'Alternative text',
                            type: 'string',
                        }),
                    ],
                }),
            ],
        }),


        defineField({
            name: 'specifications',
            title: 'Specifications',
            type: 'text',
        }),

        defineField({
            name: 'mainParent',
            title: 'Main Parent Category',
            type: 'reference',
            to: [{ type: 'productCategory' }],
            icon: FiFolder,
            description: 'Choose a parent category for this product.',
            validation: (Rule) => Rule.required(),
        }),



        defineField({
            name: 'createdAt',
            title: 'Created At',
            type: 'datetime',
            validation: (Rule) => Rule.required(),
            initialValue: () => new Date().toISOString(),

        })


    ],

    // Shows "NOINDEX" next to hidden products in the Studio list
    preview: {
        select: {
            title: 'name',
            media: 'image',
            seoIndex: 'seoIndex',
        },
        prepare({ title, media, seoIndex }) {
            return {
                title: title || 'Untitled product',
                subtitle: seoIndex === 'noindex' ? '🚫 NOINDEX' : '',
                media,
            }
        },
    },
})