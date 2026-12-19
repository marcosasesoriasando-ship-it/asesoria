# Guía del panel de edición y del formulario de citas

Esta guía explica, paso a paso y sin tecnicismos, cómo editar la web y cómo recibir las citas en tu email.

---

## 1. El panel de edición (en `tudominio.es/admin`)

Es una página privada desde la que puedes cambiar textos, servicios, preguntas frecuentes, el calendario fiscal y los artículos del blog **sin tocar código**. Es gratuito (se llama *Decap CMS*).

### Qué puedes editar

| Sección del panel | Qué cambia en la web |
|---|---|
| **Artículos del blog** | Crear, editar y publicar artículos |
| **Servicios** | Texto, «Qué incluye», «Para quién» y preguntas de cada página de servicio |
| **Datos y ajustes → Datos de la asesoría** | Nombre, dirección, teléfono, horario, opiniones, equipo, colores, logo, Calendly… |
| **Datos y ajustes → Página «Quiénes somos»** | Titular, historia y valores (el equipo se edita en *Datos de la asesoría*) |
| **Datos y ajustes → Preguntas frecuentes** | Las preguntas de la web (y del futuro chatbot) |
| **Datos y ajustes → Calendario fiscal** | Los plazos que aparecen en la portada |

### Cómo se usa

1. Entra en `https://tudominio.es/admin` y pulsa **«Iniciar sesión con GitHub»**.
2. Elige a la izquierda lo que quieres cambiar (por ejemplo, *Artículos del blog*).
3. Edita los campos. A la derecha verás una vista previa.
4. Pulsa **«Publicar» → «Publicar ahora»**.
5. Espera **1 o 2 minutos**: Netlify vuelve a montar la web sola con tus cambios.

### Artículos en borrador

- Cada artículo tiene la casilla **«Borrador (no publicar todavía)»**. Los artículos nuevos la tienen marcada.
- Mientras esté marcada, el artículo **no aparece en la web publicada**.
- Cuando lo hayáis revisado, desmarca la casilla y pulsa «Publicar».
- *Mientras toda la web esté en «modo borrador» (vista previa, antes del lanzamiento), los borradores se ven con una etiqueta amarilla «Borrador» para poder revisarlos.*

### Cambiar los colores o poner el logo

En *Datos y ajustes → Datos de la asesoría → Estilo*:
- **Colores de la web**: «Colores del logotipo (negro + gris)», «Azul marino + dorado» o «Verde petróleo + blanco».
- **Logotipo**: sube la imagen. Si lo dejas vacío, se muestra el nombre como logotipo provisional.

### Añadir Calendly más adelante

En *Datos de la asesoría → Cita online*, pega tu enlace de Calendly. Aparecerá un botón «Ver horas disponibles» encima del formulario de cita. Para quitarlo, borra el enlace.

### Lanzar la web (quitar el aviso amarillo)

Cuando todos los datos sean reales, en *Datos de la asesoría* desmarca **«Modo borrador»**. Así desaparece el aviso amarillo y Google puede empezar a mostrar la web.

---

## 2. Activar el inicio de sesión del panel (una sola vez, al publicar)

*Lo haremos juntos en la fase de publicación. Lo dejo apuntado aquí como referencia.*

1. **En GitHub**: *Settings → Developer settings → OAuth Apps → New OAuth App*.
   - *Application name*: Panel web asesoría
   - *Homepage URL*: la dirección de la web (p. ej. `https://tudominio.es`)
   - *Authorization callback URL*: `https://api.netlify.com/auth/done`
   - Guarda el **Client ID** y genera un **Client secret**.
2. **En Netlify**: *Site configuration → Access & security → OAuth → Install provider → GitHub*. Pega el Client ID y el Client secret.
3. Listo: ya puedes entrar en `/admin` con tu cuenta de GitHub.

Para que otra persona del despacho pueda editar, invítala como colaboradora del repositorio en GitHub (*Settings → Collaborators*).

---

## 3. Recibir las citas del formulario en tu email

El formulario de la página de Contacto usa **Netlify Forms** (gratis, sin instalar nada).

1. En Netlify, abre tu sitio → **Forms** → pulsa **«Enable form detection»** y vuelve a publicar la web.
2. Verás un formulario llamado **«cita»**.
3. Ve a **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**.
4. Elige el formulario «cita» y escribe el email donde quieres recibir las solicitudes.

Cada solicitud llega con: nombre, email, teléfono, tipo de cliente, servicio, cómo prefiere que le contactéis y el mensaje. Además, todas quedan guardadas en la sección *Forms* de Netlify.

El formulario incluye una protección antispam invisible y la casilla obligatoria de aceptación de la política de privacidad.
