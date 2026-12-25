import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** Oyunun claude.ai yapıtı olarak derlenmiş hâli: göreli adresler, sabit dosya adları, gömülü yazı tipleri. */
export default defineConfig({
  root: 'yapit',
  base: './',
  publicDir: false,
  plugins: [react()],
  build: {
    outDir: '../dist-yapit',
    emptyOutDir: true,
    assetsInlineLimit: 100_000,
    chunkSizeWarningLimit: 700,
    rollupOptions: { output: { entryFileNames: 'oyun.js', chunkFileNames: '[name].js', assetFileNames: '[name][extname]' } },
  },
});
