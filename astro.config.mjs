import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.asesoriasando.com', // dominio de la asesoría (el del email)
  integrations: [
    sitemap({ filter: (page) => !page.includes('/gracias') && !page.includes('/admin') }),
  ],
});
