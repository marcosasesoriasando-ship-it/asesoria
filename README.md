# Web de la asesoría

Web hecha con [Astro](https://astro.build) y publicada en Netlify.

## Qué archivos editar (sin saber programar)

Lo más cómodo es usar el **panel de edición** en `/admin`. Mira la guía: [GUIA-PANEL.md](GUIA-PANEL.md).

Si prefieres editar los archivos directamente:

| Quiero cambiar... | Archivo |
|---|---|
| Nombre, dirección, teléfono, horario, opiniones, colores, logo, Calendly | `datos-asesoria.md` |
| Páginas de servicios | `contenido/servicios/*.md` |
| Artículos del blog | `contenido/blog/*.md` |
| Página «Quiénes somos» | `contenido/nosotros.md` |
| Preguntas frecuentes (web y chatbot) | `contenido/preguntas-frecuentes.yml` |
| Plazos del calendario fiscal | `src/data/calendario-fiscal.json` |
| Asistente virtual: bienvenida, límites y preguntas extra | `contenido/chatbot.yml` |
| Fotos y logotipo | carpeta `public/imagenes/` |

Al guardar un cambio, Netlify vuelve a publicar la web sola en 1 o 2 minutos.

## Para desarrolladores

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # genera la base de conocimiento del asistente y dist/
```

Asistente virtual: `src/components/Asistente.astro` (ventana del chat) y
`netlify/functions/chat/index.mts` (servidor, ruta `/api/chat`). Variables de entorno en Netlify:
`ANTHROPIC_API_KEY` (obligatoria), `CHATBOT_MODELO` (opcional, por defecto `claude-opus-5-5`) y
`CHATBOT_SAL` (opcional, texto aleatorio para anonimizar el contador de uso). El límite de uso
se guarda en Netlify Blobs (almacén `chatbot-limites`). Para probarlo en local: `npx netlify dev`.
