import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Pages',
    description: 'Homepage content and sections.',
  },
  fields: [
    {
      name: 'heroHeading',
      type: 'text',
      defaultValue: 'Transform Your Workspace into a Digital Powerhouse',
    },
    {
      name: 'heroSubheading',
      type: 'textarea',
      defaultValue:
        "Bangladesh's most trusted printing technology partner — delivering intelligent office printing, production press, wide-format, and barcode solutions backed by 12 years of expertise and a nationwide network of 9 branches.",
    },
    {
      name: 'heroPrimaryCta',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', defaultValue: 'Explore Our Products' },
        { name: 'url', type: 'text', defaultValue: '/products' },
      ],
    },
    {
      name: 'heroSecondaryCta',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', defaultValue: 'Request a Quote' },
        { name: 'url', type: 'text', defaultValue: '/contact' },
      ],
    },
  ],
}
