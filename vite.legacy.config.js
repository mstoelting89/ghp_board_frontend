import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

/**
 * Build des ALTEN Stands (eingefroren aus Commit e92a3aa) unter der normalen URL "/".
 * Quellcode liegt in legacy/, Bilder/Assets und Daten werden mit der neuen Seite geteilt.
 * Kann gelöscht werden, sobald die überarbeitete Seite live unter "/" läuft.
 */
export default defineConfig({
  root: fileURLToPath(new URL('./legacy', import.meta.url)),
  base: '/',
  publicDir: fileURLToPath(new URL('./public', import.meta.url)),
  plugins: [vue()],
  resolve: {
    alias: [
      { find: /^@\/assets\//, replacement: fileURLToPath(new URL('./src/assets/', import.meta.url)) },
      { find: '@', replacement: fileURLToPath(new URL('./legacy/src', import.meta.url)) },
    ],
  },
  build: {
    outDir: fileURLToPath(new URL('./dist', import.meta.url)),
    emptyOutDir: true,
  },
  server: {
    host: true,
    port: 5174,
  },
});
