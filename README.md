# Web de la asesoría

Web hecha con [Astro](https://astro.build) y publicada en Netlify.

## Qué archivos editar (sin saber programar)

| Quiero cambiar... | Archivo |
|---|---|
| Nombre, dirección, teléfono, horario, servicios, opiniones | `datos-asesoria.md` |
| Preguntas frecuentes (web y chatbot) | `contenido/preguntas-frecuentes.md` |
| Plazos del calendario fiscal | `src/data/calendario-fiscal.json` |
| Colores | `src/styles/global.css` (variables del principio) |
| Fotos | carpeta `imagenes/` |

Al guardar un cambio en GitHub, Netlify vuelve a publicar la web sola en 1 o 2 minutos.

## Para desarrolladores

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # genera dist/
```
