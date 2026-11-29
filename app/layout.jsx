import { Head } from 'nextra/components'
import 'nextra-theme-docs/style.css'
import './globals.css'

const rawBasePath = (process.env.BASE_PATH || '').trim().replace(/\/+$/, '')
const basePath = rawBasePath && rawBasePath !== '/' ? (rawBasePath.startsWith('/') ? rawBasePath : `/${rawBasePath}`) : ''

export const metadata = {
  title: {
    default: 'Repostify',
    template: '%s | Repostify',
  },
  description: 'Repostify Discord bot documentation.',
  icons: {
    icon: `${basePath}/favicon.svg`,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className="dark" suppressHydrationWarning>
      <Head
        color={{ hue: 235, saturation: 86, lightness: { dark: 65, light: 65 } }}
        backgroundColor={{ dark: '#0b0d14', light: '#0b0d14' }}
      />
      <body>{children}</body>
    </html>
  )
}
