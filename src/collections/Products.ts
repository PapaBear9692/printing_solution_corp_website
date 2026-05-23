import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'brand', 'category', 'featured', 'order'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Product Name',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'URL Slug',
      required: true,
      unique: true,
      admin: {
        description: 'e.g. ricoh-im-c3002',
      },
    },
    {
      name: 'brand',
      type: 'text',
      label: 'Brand',
      required: true,
      admin: {
        description: 'e.g. Ricoh, Zebra, HP',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'product-categories',
      label: 'Category',
      required: true,
    },
    {
      name: 'subCategory',
      type: 'text',
      label: 'Sub-Category',
      admin: {
        description: 'e.g. Colour MFP, Industrial Label Printer',
      },
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      label: 'Short Description',
      admin: {
        description: '1-2 sentence summary for cards and listings.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Full Description',
    },
    {
      name: 'keyFeatures',
      type: 'array',
      label: 'Key Features',
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'specifications',
      type: 'array',
      label: 'Technical Specifications',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'overview',
      type: 'textarea',
      label: 'Product Overview',
    },
    {
      name: 'useCases',
      type: 'textarea',
      label: 'Use Cases',
    },
    {
      name: 'whyChoose',
      type: 'textarea',
      label: 'Why Choose from SPSL',
    },
    {
      name: 'compatibleMedia',
      type: 'textarea',
      label: 'Compatible Media & Consumables',
    },
    {
      name: 'relatedProducts',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      label: 'Related Products',
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Product',
      defaultValue: false,
      admin: {
        description: 'Featured products appear on the homepage.',
      },
    },
    {
      name: 'published',
      type: 'checkbox',
      label: 'Published',
      defaultValue: true,
    },
    {
      name: 'order',
      type: 'number',
      label: 'Display Order',
      defaultValue: 0,
    },
    {
      name: 'metaTitle',
      type: 'text',
      label: 'Meta Title',
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      label: 'Meta Description',
    },
  ],
}
