import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const HERO_SIZES = '(min-width: 1024px) 78vw, 190vw'
const HERO_IMAGES = ['clinic', 'clinic-doctor']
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
        const images = HERO_IMAGES.map((name) => [find(`${name}-1100`, 'webp'), find(`${name}-1738`, 'webp')]).filter(([small, large]) => small && large)
        return [
          ...images.map(([small, large], index) => ({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'image',
              type: 'image/webp',
              imagesrcset: `./${small} 1100w, ./${large} 1738w`,
              imagesizes: HERO_SIZES,
              ...(index === 0 ? { fetchpriority: 'high' } : {}),
            },
            injectTo: 'head',
          })),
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
