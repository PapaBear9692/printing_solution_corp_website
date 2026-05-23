'use client'

import { usePathname } from 'next/navigation'

export function PageTransitionWrapper({ children }) {
  const pathname = usePathname()
  return <div key={pathname}>{children}</div>
}
