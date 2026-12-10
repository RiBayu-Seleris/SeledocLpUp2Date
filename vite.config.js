import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const HERO_SIZES = '(min-width: 1024px) 62vw, 104vw'
const HERO_FONTS = ['sora-latin-wght-normal', 'plus-jakarta-sans-latin-wght-normal']

function preloadHero() {
  return {
    name: 'preload-hero',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        const files = Object.keys(bundle ?? {})
        const find = (name, type) => files.find((file) => new RegExp(`/${name}-[\\w-]{8}\\.${type}$`).test(file))
        const fonts = HERO_FONTS.map((name) => find(name, 'woff2')).filter(Boolean)
        const [small, large, head] = ['hero-1032', 'hero-1754', 'hero-head'].map((name) => find(name, 'webp'))
        if (!small || !large || !head) throw new Error('Aset hero untuk preload tidak ditemukan')
        return [
          {
            tag: 'link',
            attrs: { rel: 'preload', as: 'image', type: 'image/webp', imagesrcset: `./${small} 1032w, ./${large} 1754w`, imagesizes: HERO_SIZES, fetchpriority: 'high' },
            injectTo: 'head',
          },
          {
            tag: 'link',
            attrs: { rel: 'preload', as: 'image', type: 'image/webp', href: `./${head}` },
            injectTo: 'head',
          },
          ...fonts.map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `./${file}`, crossorigin: true },
            injectTo: 'head',
          })),
        ]
      },
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), preloadHero()],
  build: {
    sourcemap: false,
    target: 'es2022',
    assetsInlineLimit: 2048,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('/gsap/') || id.includes('/lenis/')) return 'motion-engine'
          if (id.includes('react-dom') || id.includes('/react/') || id.includes('/scheduler/')) return 'react-vendor'
          return undefined
        },
      },
    },
  },
})
