import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedDate', 'updatedAt'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Article Title',
      required: true,
    },
    {
      name: 'excerpt',
      type: 'textarea',
      label: 'Excerpt',
      required: true,
      admin: {
        description: 'Short summary displayed on the card.',
      },
    },
    {
      name: 'slug',
      type: 'text',
      label: 'URL Slug',
      required: true,
      unique: true,
      admin: {
        description: 'e.g. true-cost-unmanaged-printing',
      },
    },
    {
      name: 'category',
      type: 'text',
      label: 'Category',
      defaultValue: 'General',
      admin: {
        description: 'Displayed as a tag on the card.',
      },
    },
    {
      name: 'publishedDate',
      type: 'date',
      label: 'Published Date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd MMMM yyyy',
        },
      },
    },
    {
      name: 'readTime',
      type: 'text',
      label: 'Read Time',
      defaultValue: '5 min read',
    },
    {
      name: 'color',
      type: 'text',
      label: 'Card Accent Color',
      defaultValue: '#2563eb',
      admin: {
        description: 'Hex color for category badge and card accent.',
      },
    },
  ],
}
