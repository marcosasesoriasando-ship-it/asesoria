---
# ============================================================
#  DATOS DE LA ASESORÍA: fuente única de los datos de la web
# ------------------------------------------------------------
#  · Cambia solo el texto que va DESPUÉS de los dos puntos.
#  · Deja las comillas "..." si ya están puestas.
#  · Todo lo marcado "PROVISIONAL" es un ejemplo inventado: hay que cambiarlo.
#  · Cuando todos los datos sean reales, pon  modoBorrador: false
#    (así desaparece el aviso amarillo de "datos provisionales").
# ============================================================

modoBorrador: true

estilo:
  # Paleta de colores de toda la web:
  #   "sando"    = colores del logotipo (negro + gris + blanco)  ← recomendada
  #   "marino"   = azul marino + dorado
  #   "petroleo" = verde petróleo + blanco
  paleta: "sando"
  # Logotipo: vacío = se usa el logotipo de Asesoría Sando ya integrado en la web
  # (public/imagenes/logo-sando.svg). Solo rellénalo para sustituirlo por otra imagen.
  logo: ""

cita:
  # Para añadir Calendly más adelante, pega aquí tu enlace (p. ej. "https://calendly.com/tu-asesoria/30min").
  # Si está vacío, solo se muestra el formulario de cita.
  calendlyUrl: ""

identidad:
  nombre: "Asesoría Sando"
  razonSocial: "Asesoría Sando"           # PENDIENTE: razón social exacta (p. ej. "..., S.L.")
  cif: "B00000000"                         # PROVISIONAL
  anioFundacion: 1993
  colegiaciones:                           # PROVISIONAL
    - "Colegio de Economistas"
    - "Colegio de Graduados Sociales"
    - "Asociación Española de Asesores Fiscales"
  eslogan: "Tu asesoría fiscal, contable y laboral, cerca de ti y en tu móvil"   # PROVISIONAL

contacto:
  direccion: "Calle Mayor, 10, 2.º A"      # PROVISIONAL
  codigoPostal: "28001"                    # PROVISIONAL
  ciudad: "Madrid"                         # PROVISIONAL
  provincia: "Madrid"                      # PROVISIONAL
  telefono: "+34 910 000 000"              # PROVISIONAL
  whatsapp: "+34 600 000 000"              # PROVISIONAL
  email: "info@example.com"                # PROVISIONAL
  horario:                                 # PROVISIONAL
    - "Lunes a jueves: 9:00 a 14:00 y 16:00 a 19:00"
    - "Viernes: 9:00 a 15:00"
  fichaGoogle: ""                          # PENDIENTE: enlace a la ficha de Google
  redes:                                   # PENDIENTE
    linkedin: ""
    instagram: ""

cifras:                                    # PROVISIONAL (datos de confianza del inicio)
  clientes: "+350"
  valoracionGoogle: "4,9"

clientes:                                  # PROVISIONAL
  tipos: ["Autónomos", "Pymes", "Particulares"]
  sectores: ["Hostelería", "Comercio", "Construcción", "Profesionales liberales", "Tecnología"]

opiniones:                                 # PROVISIONAL: sustituir por opiniones reales (por ejemplo, de Google)
  - texto: "Desde que llevan mi contabilidad no tengo que preocuparme por los plazos. Siempre me avisan con tiempo y me explican todo con claridad."
    autor: "Laura M."
    tipo: "Autónoma, diseño gráfico"
  - texto: "Nos ayudaron a constituir la sociedad y ahora gestionan las nóminas de nuestros doce empleados. Rápidos, cercanos y muy profesionales."
    autor: "Javier R."
    tipo: "Gerente, empresa de reformas"
  - texto: "Me resolvieron la herencia de mis padres con mucha paciencia y sin complicaciones. Totalmente recomendables."
    autor: "Carmen G."
    tipo: "Particular"

legal:                                     # PENDIENTE: datos para el aviso legal y la política de privacidad
  # Si es sociedad: "Inscrita en el Registro Mercantil de [provincia], tomo X, folio X, hoja X"
  registroMercantil: ""
  # Profesión colegiada: "Colegio de Economistas de [provincia], n.º de colegiado X"
  colegiacion: ""
  # Delegado de protección de datos (solo si lo tenéis designado): nombre y email
  delegadoProteccionDatos: ""
  fechaActualizacion: "2026-12-19"

fotos:                                     # Fotos opcionales: mientras estén vacías, no se muestran.
  oficina: ""      # Foto del interior de la oficina (horizontal). Sale en «Quiénes somos». Ej.: "/imagenes/oficina.jpg"
  fachada: ""      # Foto de la fachada o del portal, para encontraros. Sale en «Contacto».

equipo:                                    # PROVISIONAL: nombre, cargo, una línea y foto de cada persona
  - nombre: "Nombre y apellidos"
    cargo: "Socio director · Economista"
    descripcion: "Más de 30 años asesorando a empresas y autónomos en materia fiscal y contable."
    foto: ""
  - nombre: "Nombre y apellidos"
    cargo: "Responsable del área laboral · Graduado social"
    descripcion: "Especialista en nóminas, contratación y relaciones con la Seguridad Social."
    foto: ""
  - nombre: "Nombre y apellidos"
    cargo: "Asesora fiscal"
    descripcion: "Declaraciones de la renta, herencias y fiscalidad de particulares."
    foto: ""
precios: ""                                # PENDIENTE (opcional): "desde X €/mes"
---

# Datos por completar

Esta lista indica lo que falta para que la web esté lista para publicarse:

- [x] Nombre comercial (Asesoría Sando) y año de fundación (1993)
- [ ] Razón social, CIF y datos del Registro Mercantil (aviso legal)
- [ ] Revisión de los textos legales por un profesional
- [ ] Colegiaciones (con número de colegiado)
- [ ] Dirección, teléfono, WhatsApp, email y horario
- [ ] Redes sociales y enlace a la ficha de Google
- [ ] Qué incluye cada servicio (carpeta `contenido/servicios`)
- [ ] Tipos de clientes y sectores
- [ ] Equipo (nombre, cargo, una línea y foto)
- [ ] Opiniones reales de clientes
- [ ] Cifras de confianza (número de clientes, valoración)
- [x] Logotipo (vectorizado a partir de la imagen de Facebook; mejor si tenéis el archivo original)
- [ ] Respuestas a las preguntas frecuentes (archivo `contenido/preguntas-frecuentes.yml`)
- [ ] Fotos (carpeta `public/imagenes`)
- [ ] Revisar y aprobar los artículos de ejemplo del blog (están en borrador)
