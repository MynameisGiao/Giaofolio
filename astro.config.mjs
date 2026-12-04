// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://giaofolio.vercel.app',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
});
