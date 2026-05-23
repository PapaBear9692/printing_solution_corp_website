export function generateThemeCSS(themeData) {
  const defaults = {
    primaryColor: '#0a1628',
    secondaryColor: '#c41e3a',
    accentColor: '#d4af37',
    backgroundColor: '#faf9f7',
    foregroundColor: '#1c1917',
    headingFontSize: 1.0,
    bodyFontSize: 1.0,
  }

  const d = themeData || {}
  const primary = d.primaryColor || defaults.primaryColor
  const secondary = d.secondaryColor || defaults.secondaryColor
  const accent = d.accentColor || defaults.accentColor
  const background = d.backgroundColor || defaults.backgroundColor
  const foreground = d.foregroundColor || defaults.foregroundColor
  const headingScale = d.headingFontSize ?? defaults.headingFontSize
  const bodyScale = d.bodyFontSize ?? defaults.bodyFontSize

  return `
    :root {
      --primary: ${primary};
      --secondary: ${secondary};
      --accent: ${accent};
      --background: ${background};
      --foreground: ${foreground};
      --card: ${background};
      --card-foreground: ${foreground};
      --popover: ${background};
      --popover-foreground: ${foreground};
      --primary-foreground: #ffffff;
      --secondary-foreground: #ffffff;
      --accent-foreground: #1c1917;
      --muted: #f1f5f9;
      --muted-foreground: #6b7280;
      --border: rgba(10,22,40,0.1);
      --input: rgba(10,22,40,0.1);
      --ring: ${secondary};
      --surface-elevated: rgba(10,22,40,0.04);
      --surface-hover: rgba(10,22,40,0.07);
      --surface-border: rgba(10,22,40,0.1);
      --text-primary: ${foreground};
      --text-secondary: #4b5563;
      --text-muted: #6b7280;
      --heading-font-scale: ${headingScale};
      --body-font-scale: ${bodyScale};
    }
  `.trim()
}
