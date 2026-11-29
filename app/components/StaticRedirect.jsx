const rawBasePath = (process.env.BASE_PATH || '').trim().replace(/\/+$/, '')
const basePath = rawBasePath && rawBasePath !== '/' ? (rawBasePath.startsWith('/') ? rawBasePath : `/${rawBasePath}`) : ''

export function StaticRedirect({ to }) {
  const target = `${basePath}${to}`
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(target)});`,
        }}
      />
      <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', color: '#9aa4bf' }}>
        <a href={target} style={{ color: '#828df8' }}>
          Continue to Repostify
        </a>
      </main>
    </>
  )
}
