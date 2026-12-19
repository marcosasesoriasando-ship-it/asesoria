# Guía del panel de edición, del formulario de citas y del asistente virtual

Esta guía explica, paso a paso y sin tecnicismos, cómo editar la web, cómo recibir las citas en tu email y cómo activar el asistente virtual (chatbot).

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
| **Datos y ajustes → Preguntas frecuentes** | Las preguntas de la web (también las usa el asistente) |
| **Datos y ajustes → Calendario fiscal** | Los plazos que aparecen en la portada |
| **Datos y ajustes → Asistente virtual (chatbot)** | Mostrarlo u ocultarlo, mensaje de bienvenida, preguntas rápidas, límites de uso y preguntas que solo usa el asistente |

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

---

## 4. El asistente virtual (chatbot)

En todas las páginas aparece el botón **«¿Dudas? IA»**, encima del de WhatsApp. Al pulsarlo se abre un chat que:

- Responde dudas generales con **la información de la web**: preguntas frecuentes, servicios, datos de contacto y las preguntas de *Datos y ajustes → Asistente virtual*.
- Ante dudas personales o complejas, **deriva** a pedir cita, WhatsApp o llamar (además, esos tres botones están siempre visibles).
- Avisa de forma visible de que es **una IA** y de que **no sustituye el asesoramiento profesional**.
- **No pide datos sensibles**. Si alguien escribe un DNI, NIE, IBAN o número de tarjeta, el mensaje **no se envía** a la IA.
- **No guarda las conversaciones.**

### Cómo enseñarle cosas nuevas

Añade o cambia preguntas y respuestas en el panel:

- **Preguntas frecuentes**: salen en la web *y* las usa el asistente.
- **Asistente virtual → Preguntas y respuestas solo para el asistente**: no salen en la web.

Al guardar, la web se vuelve a publicar sola y el asistente ya lo sabe en 1–2 minutos.

### Activarlo (una sola vez, al publicar)

El asistente usa **Claude**, la IA de Anthropic. Hace falta una cuenta y una «clave» (una contraseña para que la web pueda usar la IA). La clave **solo se guarda en Netlify (el servidor)**, nunca en la web que ven los visitantes.

1. Crea una cuenta en **console.anthropic.com** con el email de la asesoría.
2. En **Billing**, añade una tarjeta y compra crédito (por ejemplo, 10 €). Funciona con saldo prepago: si **no** activas la recarga automática, **cuando se acaba el saldo el asistente se para y no hay cargos por sorpresa** (la web sigue funcionando y el chat invita a pedir cita).
3. En **Settings → Limits**, pon un **límite de gasto mensual** (recomendado: 10 €).
4. En **API Keys → Create Key**, crea una clave llamada «web asesoría» y cópiala. *No la compartas ni la pegues en ningún otro sitio.*
5. En Netlify: tu sitio → **Site configuration → Environment variables → Add a variable**:
   - Nombre: `ANTHROPIC_API_KEY`
   - Valor: la clave que copiaste.
6. En **Deploys → Trigger deploy → Deploy site** para que la web la use.

Hasta que pongas la clave, el asistente responde con un mensaje que invita a pedir cita o escribir por WhatsApp, así que la web funciona igual.

### Límites para evitar abusos y gastos

| Protección | Valor por defecto | Dónde se cambia |
|---|---|---|
| Mensajes por persona y día | 20 | Panel → Asistente virtual → Límites |
| Mensajes totales de la web al día | 100 | Panel → Asistente virtual → Límites |
| Longitud máxima de cada mensaje | 600 caracteres | (fijo) |
| Gasto máximo al mes | el que pongas | console.anthropic.com → Settings → Limits |

### Cuánto cuesta

Se paga por uso. Como referencia orientativa con el modelo que viene configurado (**Claude Opus 5.5**, el más capaz): unos **2 céntimos por pregunta**, es decir, unos 2 € por cada 100 preguntas.

Si se quiere gastar menos, se puede cambiar a **Claude Haiku 5.5** (más rápido y unas 40 veces más barato, con respuestas algo más sencillas) sin tocar código: en Netlify → *Environment variables* añade `CHATBOT_MODELO` con el valor `claude-haiku-5-5` y vuelve a publicar.

En **console.anthropic.com → Usage** ves en todo momento lo que se ha gastado.

### Apagarlo

Panel → *Asistente virtual* → desmarca **«Mostrar el asistente en la web»**.

