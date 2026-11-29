import path from 'node:path'
import { fileURLToPath } from 'node:url'
import nextra from 'nextra'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rawBasePath = (process.env.BASE_PATH || '').trim().replace(/\/+$/, '')
const basePath = rawBasePath && rawBasePath !== '/' ? (rawBasePath.startsWith('/') ? rawBasePath : `/${rawBasePath}`) : ''

const withNextra = nextra({
  search: false,
  defaultShowCopyCode: true,
  unstable_shouldAddLocaleToLinks: true,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  outputFileTracingRoot: __dirname,
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  i18n: {
    locales: ['en', 'ru', 'uk', 'es', 'pt', 'de', 'fr', 'tr', 'pl', 'ja'],
    defaultLocale: 'en',
  },
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
}

export default withNextra(nextConfig)
