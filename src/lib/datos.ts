// Lee los archivos editables (datos-asesoria.md, preguntas frecuentes, servicios y blog)
// para que el resto de la web los use. No hace falta tocar este archivo.
import { parse } from 'yaml';
import { getCollection } from 'astro:content';
import datosRaw from '../../datos-asesoria.md?raw';
import faqRaw from '../../contenido/preguntas-frecuentes.yml?raw';
import chatbotRaw from '../../contenido/chatbot.yml?raw';

const frontmatter = datosRaw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
export const datos = parse(frontmatter ? frontmatter[1] : '') as any;

export const anios = new Date().getFullYear() - Number(datos.identidad.anioFundacion);

export const telHref = (t: string) => 'tel:' + t.replace(/[^\d+]/g, '');
export const waHref = (t: string, texto = 'Hola, me gustaría pedir información.') =>
  'https://wa.me/' + t.replace(/\D/g, '') + '?text=' + encodeURIComponent(texto);

export const faqs: { pregunta: string; respuesta: string }[] =
  (parse(faqRaw)?.preguntas ?? []).filter((f: any) => f?.pregunta && f?.respuesta);

export async function getServicios() {
  const lista = await getCollection('servicios');
  return lista.sort((a, b) => a.data.orden - b.data.orden);
}

// Los artículos en borrador solo se ven mientras la web está en modo borrador
// (vista previa) y siempre llevan una etiqueta "Borrador". Con modoBorrador: false
// desaparecen hasta que se desmarque la casilla "Borrador" del artículo.
export const verBorradores = Boolean(datos.modoBorrador);
export async function getArticulos() {
  const lista = await getCollection('blog', ({ data }) => verBorradores || !data.borrador);
  return lista.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

export const fechaLarga = (d: Date) =>
  new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

// Ajustes del asistente virtual (contenido/chatbot.yml).
export const chatbot = (parse(chatbotRaw) ?? {}) as {
  activo?: boolean; bienvenida?: string; sugerencias?: string[];
};
