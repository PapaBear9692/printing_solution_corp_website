import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'count', 'updatedAt'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Product Name',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
      required: true,
    },
    {
      name: 'count',
      type: 'text',
      label: 'Product Count Label',
      defaultValue: '10+ Products',
      admin: {
        description: 'e.g. "30+ Products" or "5+ Solutions"',
      },
    },
    {
      name: 'href',
      type: 'text',
      label: 'URL Path',
      defaultValue: '/products',
      admin: {
        description: 'Internal link path, e.g. /products/office-printing-solutions',
      },
    },
    {
      name: 'icon',
      type: 'text',
      label: 'Lucide Icon Name',
      defaultValue: 'Printer',
      admin: {
        description: 'Name of the Lucide React icon to display (e.g. Printer, Factory, Barcode).',
      },
    },
    {
      name: 'color',
      type: 'text',
      label: 'Theme Color',
      defaultValue: '#2563eb',
      admin: {
        description: 'Hex color used for the card accent.',
      },
    },
    {
      name: 'order',
      type: 'number',
      label: 'Display Order',
      defaultValue: 0,
      admin: {
        description: 'Lower numbers appear first.',
      },
    },
  ],
}
