import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'seledoc-language-alternates',
      transformIndexHtml: {
        order: 'post',
        handler(_html, { path }) {
          const english = path.startsWith('/en/')
          return [
            { tag: 'link', attrs: { rel: 'alternate', hreflang: 'id', href: english ? '../' : './' }, injectTo: 'head' },
            { tag: 'link', attrs: { rel: 'alternate', hreflang: 'en', href: english ? './' : './en/' }, injectTo: 'head' },
            { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: english ? '../' : './' }, injectTo: 'head' },
          ]
        },
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: {
        id: fileURLToPath(new URL('./index.html', import.meta.url)),
        en: fileURLToPath(new URL('./en/index.html', import.meta.url)),
      },
    },
    sourcemap: false,
    target: 'es2022',
    assetsInlineLimit: 2048,
  },
})
