import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.example.com', // PENDIENTE: poner aquí el dominio definitivo
  integrations: [
    sitemap({ filter: (page) => !page.includes('/gracias') && !page.includes('/admin') }),
  ],
});
