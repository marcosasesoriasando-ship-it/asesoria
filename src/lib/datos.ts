// Lee los archivos editables (datos-asesoria.md y preguntas-frecuentes.md)
// para que el resto de la web los use. No hace falta tocar este archivo.
import { parse } from 'yaml';
import datosRaw from '../../datos-asesoria.md?raw';
import faqRaw from '../../contenido/preguntas-frecuentes.md?raw';

const frontmatter = datosRaw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
export const datos = parse(frontmatter ? frontmatter[1] : '') as any;

export const anios = new Date().getFullYear() - Number(datos.identidad.anioFundacion);

export const telHref = (t: string) => 'tel:' + t.replace(/[^\d+]/g, '');
export const waHref = (t: string, texto = 'Hola, me gustaría pedir información.') =>
  'https://wa.me/' + t.replace(/\D/g, '') + '?text=' + encodeURIComponent(texto);

export const faqs = faqRaw
  .replace(/<!--[\s\S]*?-->/g, '')
  .split(/^## /m)
  .slice(1)
  .map((bloque) => {
    const [pregunta, ...resto] = bloque.split('\n');
    return { pregunta: pregunta.trim(), respuesta: resto.join('\n').trim() };
  })
  .filter((f) => f.pregunta && f.respuesta);
