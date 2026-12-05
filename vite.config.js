import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

const manifest = {
  name: 'Her Circle',
  short_name: 'Her Circle',
  description:
    'Bilingual GBV rights, support discovery, and economic pathways information for women and girls in Ethiopia. Not a service provider.',
  theme_color: '#E85D04',
  background_color: '#FDF7F2',
  display: 'standalone',
  orientation: 'portrait-primary',
  start_url: '/',
  scope: '/',
  lang: 'en',
  categories: ['education', 'lifestyle'],
  icons: [
    {
      src: 'icons/icon-192.png',
      sizes: '192x192',
      type: 'image/png',
      purpose: 'any',
    },
    {
      src: 'icons/icon-512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'any',
    },
    {
      src: 'icons/icon-192-maskable.png',
      sizes: '192x192',
      type: 'image/png',
      purpose: 'maskable',
    },
    {
      src: 'icons/icon-512-maskable.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: [
        'favicon.svg',
        'neutral.html',
        'manifest.json',
        'logo/her-circle.svg',
        'logo/her-circle.png',
        'icons/icon-192.png',
        'icons/icon-512.png',
        'icons/icon-192-maskable.png',
        'icons/icon-512-maskable.png',
      ],
      manifest,
      injectManifest: {
        // App shell + public data JSON. Never precache demo/ or audio.
        globPatterns: ['**/*.{js,css,html,ico,svg,png,woff2,json}'],
        globIgnores: [
          '**/data/demo/**',
          '**/audio/**',
          '**/*.map',
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
})
