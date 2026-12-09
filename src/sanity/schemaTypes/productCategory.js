import { defineType, defineField, defineArrayMember } from 'sanity'
import { seoIndexField } from './fields/seoIndexField'

export const productCategory = defineType({
    name: 'productCategory',
    title: 'Product Category',
    type: 'document',
    fields: [
        defineField({
            name: 'metaTitle',
            title: 'SEO Meta Title',
            type: 'string',
            description: 'Optional. Leave blank to use the name automatically.',
            validation: (Rule) => Rule.max(60).warning('Aim for 50-60 characters.'),
        }),
        defineField({
            name: 'metaDescription',
            title: 'SEO Meta Description',
            type: 'text',
            rows: 3,
            description: 'Optional. Leave blank to generate it from the description automatically.',
            validation: (Rule) => Rule.max(160).warning('Aim for 150-160 characters.'),
        }),
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
        }),

        // NEW: Index / Noindex (like Yoast)
        seoIndexField,

        defineField({
            name: 'image',
            title: 'Category Image',
            type: 'image',
            options: { hotspot: true },
            description: "Upload an image for this category",
        }),
        defineField({
            name: 'parent',
            title: 'Parent Category',
            type: 'reference',
            to: [{ type: 'productCategory' }],
            description: 'Select a parent category if this is a subcategory',
        }),

        defineField({
            name: 'description',
            title: 'Description',
            type: 'array',
            of: [
                defineArrayMember({
                    type: 'block',
                }),
            ],
        }),

        defineField({
            name: 'createdAt',
            title: 'Created At',
            type: 'datetime',
            validation: (Rule) => Rule.required(),
            initialValue: () => new Date().toISOString(),
        }),

        defineField({
            name: 'catalogue',
            title: 'Category Catalogue (PDF)',
            type: 'file',
            options: {
                accept: 'application/pdf',
            },
        }),

        defineField({
            name: 'categoryVideo',
            title: 'Upload Category Video',
            type: 'file',
            options: {
                accept: 'video/*',
            },
            description: 'Upload a video file from your computer',
        }),
        defineField({
            name: 'isActive',
            title: 'Is Active',
            type: 'boolean',
            initialValue: true,
            description: 'Is this category active?',
        })

    ],
    preview: {
        select: {
            title: 'title',
            parent: 'parent.title',
            image: 'image',
            seoIndex: 'seoIndex',
        },
        prepare(selection) {
            const { title, parent, image, seoIndex } = selection
            return {
                title: parent ? `${parent} → ${title}` : title,
                subtitle: seoIndex === 'noindex' ? '🚫 NOINDEX' : '',
                media: image,
            }
        },
    }

})