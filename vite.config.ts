import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Replaces %SITE_URL% in index.html with VITE_SITE_URL at build time.
// When unset (e.g. local dev), it becomes empty so URLs stay relative.
function injectSiteUrl(siteUrl: string): Plugin {
  return {
    name: 'inject-site-url',
    transformIndexHtml(html) {
      return html.replace(/%SITE_URL%/g, siteUrl);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/$/, '');
  return {
    plugins: [react(), injectSiteUrl(siteUrl)],
  };
});
