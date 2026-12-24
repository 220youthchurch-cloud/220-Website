import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Link previews and sitemaps need the site's full address. Vercel provides it
// while building; elsewhere these extras are simply left out.
function siteAddressFiles() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const origin = host ? `https://${host}` : ''
  const paths = ['/', '/about', '/about/what-is-220', '/about/mission-vision', '/about/beliefs', '/serve', '/events', '/sermons', '/contact', '/give']

  return {
    name: 'site-address-files',
    apply: 'build',
    transformIndexHtml() {
      if (!origin) return []
      // No og:url here: every page is served this same HTML, so it would point
      // shared event links at Home.
      return [{ tag: 'meta', attrs: { property: 'og:image', content: `${origin}/220GroupPictureMarch.jpg` }, injectTo: 'head' }]
    },
    generateBundle() {
      const robots = `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (!origin) return
      const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteAddressFiles()],
})
