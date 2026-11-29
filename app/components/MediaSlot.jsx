import fs from 'node:fs'
import path from 'node:path'

const rawBasePath = (process.env.BASE_PATH || '').trim().replace(/\/+$/, '')
const basePath = rawBasePath && rawBasePath !== '/' ? (rawBasePath.startsWith('/') ? rawBasePath : `/${rawBasePath}`) : ''

const EXTENSIONS = ['.gif', '.webp', '.png', '.jpg', '.jpeg', '.svg']

function resolveMediaAsset(name) {
  const mediaDir = path.join(process.cwd(), 'public', 'media')
  for (const ext of EXTENSIONS) {
    const file = `${name}${ext}`
    if (fs.existsSync(path.join(mediaDir, file))) {
      return `${basePath}/media/${file}`
    }
  }
  return null
}

export function MediaSlot({ name, alt = '', caption = '' }) {
  const src = resolveMediaAsset(name)

  return (
    <figure className="rp-media">
      <div className="rp-media-frame">
        {src ? (
          <img src={src} alt={alt || caption || name} loading="lazy" className="rp-media-img" />
        ) : (
          <div className="rp-media-empty">
            <span>public/media/{name}.gif</span>
          </div>
        )}
      </div>
      {caption ? <figcaption className="rp-media-caption">{caption}</figcaption> : null}
    </figure>
  )
}
