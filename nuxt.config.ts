import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  modules: ['@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: {
    families: [
      { name: 'Inter', weights: [400, 500, 600], global: true },
      { name: 'JetBrains Mono', weights: [400, 500], global: true },
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#F4F5F2' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/avatar.svg' }],
    },
  },
})
