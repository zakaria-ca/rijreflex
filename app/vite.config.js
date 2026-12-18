import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => {
  const [entry, profile] =
    mode === 'sites'
      ? ['main-sites', 'SitesProfile']
      : mode === 'pages'
        ? ['main-static', 'StaticProfile']
        : ['main', 'LocalProfile']
  return {
    plugins: [
      {
        name: 'rijreflex-ingang',
        transformIndexHtml: {
          order: 'pre',
          handler: (html) => html.replace('/src/main.jsx', '/src/' + entry + '.jsx'),
        },
      },
      react(),
    ],
    resolve: {
      alias: { '@profile': fileURLToPath(new URL('./src/' + profile + '.jsx', import.meta.url)) },
    },
    server: { proxy: { '/api': 'http://127.0.0.1:3000' } },
    // Keep every font a separate file. A small font inlined as a data: URL is
    // blocked by the Content-Security-Policy of the local server and the Worker.
    build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) },
  }
})
