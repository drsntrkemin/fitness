import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/fitness/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png'],
      // Yazı tipleri de önbelleğe girsin: şantiyede internet olmayabilir.
      workbox: { globPatterns: ['**/*.{js,css,html,woff2}'] },
      manifest: {
        name: 'Şantiye',
        short_name: 'Şantiye',
        description: 'Arsadan iskâna müstakil ev yaptıran öğretici müteahhitlik oyunu',
        lang: 'tr',
        display: 'standalone',
        start_url: '/fitness/',
        scope: '/fitness/',
        theme_color: '#173a5e',
        background_color: '#e4e8ea',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['tests/setup.ts'],
    env: { TZ: 'Europe/Istanbul' },
  },
});
