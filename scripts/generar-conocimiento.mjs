// Junta la información de la web en un solo archivo que usa el asistente virtual.
// Se ejecuta solo al publicar (npm run build). No hace falta tocar este archivo.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { parse } from 'yaml';

const leerFrontmatter = (ruta) => {
  const texto = readFileSync(ruta, 'utf8');
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return { datos: m ? parse(m[1]) ?? {} : {}, cuerpo: m ? m[2].trim() : texto };
};
const qa = (lista) =>
  (lista ?? []).filter((p) => p?.pregunta && p?.respuesta).map((p) => `P: ${p.pregunta}\nR: ${p.respuesta}`).join('\n\n');

const { datos } = leerFrontmatter('datos-asesoria.md');
const chatbot = parse(readFileSync('contenido/chatbot.yml', 'utf8')) ?? {};
const faq = parse(readFileSync('contenido/preguntas-frecuentes.yml', 'utf8')) ?? {};
const c = datos.contacto ?? {};

const servicios = readdirSync('contenido/servicios')
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ id: f.replace(/\.md$/, ''), ...leerFrontmatter(`contenido/servicios/${f}`) }))
  .sort((a, b) => (a.datos.orden ?? 99) - (b.datos.orden ?? 99));

const bloques = [
  `# ${datos.identidad?.nombre ?? 'La asesoría'}`,
  `Asesoría integral (fiscal, contable, laboral, mercantil y consultoría) fundada en ${datos.identidad?.anioFundacion}.`,
  datos.identidad?.colegiaciones?.length ? `Miembros de: ${datos.identidad.colegiaciones.join(', ')}.` : '',
  `## Contacto
Dirección: ${c.direccion}, ${c.codigoPostal} ${c.ciudad} (${c.provincia})
Teléfono: ${c.telefono}
WhatsApp: ${c.whatsapp}
Email: ${c.email}
Horario: ${(c.horario ?? []).join(' · ')}
Pedir cita: formulario en la página /contacto#cita, por teléfono, WhatsApp o email.`,
  `## Servicios`,
  ...servicios.map(({ id, datos: s, cuerpo }) =>
    [
      `### ${s.nombre} (página /servicios/${id})`,
      s.resumen,
      cuerpo,
      s.incluye?.length ? 'Incluye:\n' + s.incluye.map((i) => `- ${i}`).join('\n') : '',
      s.paraQuien?.length ? `Para: ${s.paraQuien.join(', ')}.` : '',
      qa(s.preguntas),
    ].filter(Boolean).join('\n'),
  ),
  `## Preguntas frecuentes\n${qa(faq.preguntas)}`,
  `## Más preguntas y respuestas\n${qa(chatbot.preguntas)}`,
  datos.precios ? `## Precios\n${datos.precios}` : '## Precios\nNo hay precios publicados: se da presupuesto cerrado y sin compromiso tras una primera conversación.',
  `## Páginas útiles de la web
/servicios · /nosotros · /calendario-fiscal · /preguntas-frecuentes · /blog · /contacto · /privacidad`,
];

const salida = {
  nombre: datos.identidad?.nombre ?? 'la asesoría',
  telefono: c.telefono ?? '',
  whatsapp: c.whatsapp ?? '',
  email: c.email ?? '',
  limites: {
    porPersona: Number(chatbot.limites?.mensajesPorPersonaDia) || 20,
    total: Number(chatbot.limites?.mensajesTotalesDia) || 100,
  },
  conocimiento: bloques.filter(Boolean).join('\n\n'),
};

mkdirSync('netlify/functions/chat', { recursive: true });
writeFileSync('netlify/functions/chat/conocimiento.json', JSON.stringify(salida, null, 2));
console.log(`Asistente: base de conocimiento generada (${salida.conocimiento.length} caracteres).`);
