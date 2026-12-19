import type { APIRoute } from 'astro';
import { datos } from '../lib/datos';

// Mientras la web está en modo borrador, se pide a los buscadores que no la indexen.
export const GET: APIRoute = ({ site }) => {
  const texto = datos.modoBorrador
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /gracias\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
