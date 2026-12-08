import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

/**
 * Die überarbeitete Seite läuft vorerst als Testversion unter /site/rework/.
 * Zum Livegang APP_BASE auf "/" ändern (und den Legacy-Build entfernen, siehe vite.legacy.config.js).
 */
const APP_BASE = '/site/rework/';
const isTestRoute = APP_BASE !== '/';

/** Testversion nicht von Suchmaschinen indexieren lassen + Apache-Fallback für die Unterroute */
function testRoutePlugin() {
  return {
    name: 'ghp-test-route',
    transformIndexHtml(html) {
      return isTestRoute ? html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow">') : html;
    },
    generateBundle() {
      if (!isTestRoute) return;
      this.emitFile({
        type: 'asset',
        fileName: '.htaccess',
        source: [
          '# SPA-Fallback für Apache (bei nginx wirkungslos, siehe nginx.conf)',
          'RewriteEngine On',
          `RewriteBase ${APP_BASE}`,
          'RewriteCond %{REQUEST_FILENAME} !-f',
          'RewriteCond %{REQUEST_FILENAME} !-d',
          `RewriteRule . ${APP_BASE}index.html [L]`,
          '',
        ].join('\n'),
      });
    },
  };
}

export default defineConfig({
  base: APP_BASE,
  plugins: [vue(), testRoutePlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // landet im gemeinsamen dist/ unterhalb des alten Stands
    outDir: fileURLToPath(new URL(`./dist${APP_BASE}`, import.meta.url)),
    emptyOutDir: true,
  },
  server: {
    host: true,
    port: 5173,
  },
});
