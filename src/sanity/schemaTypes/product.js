import { defineType, defineField, defineArrayMember } from 'sanity'
import { FiFolder } from 'react-icons/fi';


export const productType = defineType({
    name: 'product',
    title: 'Product',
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
})
