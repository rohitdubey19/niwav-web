import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import pageMeta from './src/pageMeta.json'

// GitHub Pages answers 200 for /consulting only if consulting.html exists, so each public
// route gets its own copy of index.html, with its own title and description. Other paths
// fall back to 404.html, which the single-page router still renders (with a 404 status).
const staticRoutes = () => ({
  name: 'static-routes',
  apply: 'build' as const,
  closeBundle() {
    const index = readFileSync(resolve('dist/index.html'), 'utf8')
    for (const [route, { title, description }] of Object.entries(pageMeta)) {
      const html = index
        .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
        .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + description)
      writeFileSync(resolve(`dist/${route}.html`), html)
    }
    copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'))
  },
})

export default defineConfig({
  plugins: [react(), staticRoutes()],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  build: {
    outDir: 'dist',
  },
})
