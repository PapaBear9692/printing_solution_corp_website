import type { GlobalConfig } from 'payload'

export const Theme: GlobalConfig = {
  slug: 'theme',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Site Settings',
    description: 'Manage site-wide theme colors and typography. Changes reflect immediately on the frontend.',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand Colors',
          fields: [
            {
              name: 'primaryColor',
              type: 'text',
              label: 'Primary Color',
              defaultValue: '#0a1628',
              validate: (val) => {
                if (!val) return true
                const trimmed = val.trim()
                if (/^#([0-9a-fA-F]{3,8})$/.test(trimmed)) return true
                if (/^rgba?\(/.test(trimmed)) return true
                return `"${val}" is not a valid color. Use hex (#0a1628) or rgba() format.`
              },
              admin: {
                description: 'Used for hero backgrounds, navbar, footer, and primary brand elements.',
                components: {
                  Field: '@/components/ColorPickerField#ColorPickerField',
                },
              },
            },
            {
              name: 'secondaryColor',
              type: 'text',
              label: 'Secondary Color',
              defaultValue: '#c41e3a',
              validate: (val) => {
                if (!val) return true
                const trimmed = val.trim()
                if (/^#([0-9a-fA-F]{3,8})$/.test(trimmed)) return true
                if (/^rgba?\(/.test(trimmed)) return true
                return `"${val}" is not a valid color. Use hex (#c41e3a) or rgba() format.`
              },
              admin: {
                description: 'Used for CTAs, highlights, hover states, and accent elements.',
                components: {
                  Field: '@/components/ColorPickerField#ColorPickerField',
                },
              },
            },
            {
              name: 'accentColor',
              type: 'text',
              label: 'Accent Color',
              defaultValue: '#d4af37',
              validate: (val) => {
                if (!val) return true
                const trimmed = val.trim()
                if (/^#([0-9a-fA-F]{3,8})$/.test(trimmed)) return true
                if (/^rgba?\(/.test(trimmed)) return true
                return `"${val}" is not a valid color. Use hex (#d4af37) or rgba() format.`
              },
              admin: {
                description: 'Used for stars, badges, emphasis, and gold foil effects.',
                components: {
                  Field: '@/components/ColorPickerField#ColorPickerField',
                },
              },
            },
          ],
        },
        {
          label: 'Typography',
          fields: [
            {
              name: 'headingFontSize',
              type: 'number',
              label: 'Heading Font Scale',
              defaultValue: 1.0,
              min: 0.8,
              max: 1.5,
              admin: {
                step: 0.05,
                description: 'Multiplier applied to all heading font sizes. 1.0 = default, 1.2 = 20% larger.',
              },
            },
            {
              name: 'bodyFontSize',
              type: 'number',
              label: 'Body Font Scale',
              defaultValue: 1.0,
              min: 0.8,
              max: 1.3,
              admin: {
                step: 0.05,
                description: 'Multiplier applied to base body font size. 1.0 = default (16px), 1.1 = ~18px.',
              },
            },
          ],
        },
        {
          label: 'Surfaces',
          fields: [
            {
              name: 'backgroundColor',
              type: 'text',
              label: 'Page Background',
              defaultValue: '#faf9f7',
              validate: (val) => {
                if (!val) return true
                const trimmed = val.trim()
                if (/^#([0-9a-fA-F]{3,8})$/.test(trimmed)) return true
                return 'Please enter a valid hex color.'
              },
              admin: {
                components: {
                  Field: '@/components/ColorPickerField#ColorPickerField',
                },
              },
            },
            {
              name: 'foregroundColor',
              type: 'text',
              label: 'Text Color',
              defaultValue: '#1c1917',
              validate: (val) => {
                if (!val) return true
                const trimmed = val.trim()
                if (/^#([0-9a-fA-F]{3,8})$/.test(trimmed)) return true
                return 'Please enter a valid hex color.'
              },
              admin: {
                components: {
                  Field: '@/components/ColorPickerField#ColorPickerField',
                },
              },
            },
          ],
        },
      ],
    },
  ],
}
