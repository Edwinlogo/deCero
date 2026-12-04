import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'favicon-32x32.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'deCero · Camisas Personalizadas & Configurador 3D',
        short_name: 'DE CERO',
        description: 'Camisas personalizadas en Armenia, Quindío. Diseña tu prenda en nuestro configurador 3D en tiempo real.',
        lang: 'es',
        theme_color: '#F5F1EA',
        background_color: '#F5F1EA',
        display: 'standalone',
        orientation: 'any',
        start_url: '/personalizador.html',
        scope: '/',
        categories: ['shopping', 'design'],
        icons: [
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,ico,webmanifest,glb}'],
        navigateFallback: null,
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
    }),
  ],
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        personalizador: resolve(__dirname, 'personalizador.html'),
      },
    },
  },
});
