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
  razonSocial: "Asesoría Sando"           # PENDIENTE: razón social exacta (p. ej. "..., S.L." o nombre del titular)
  cif: "PENDIENTE"                         # PENDIENTE: NIF/CIF (obligatorio en el aviso legal)
  anioFundacion: 1993
  colegiaciones: []                        # Si os colegiáis o asociáis, añadidlas aquí (ej.: - "Colegio de Economistas")
  eslogan: "Asesoría fiscal, laboral y contable"

contacto:
  direccion: "Calle Arroyo Plaza, s/n"
  # Dirección tal como la escribe Google Maps (se usa en «Cómo llegar» para que Google marque el sitio exacto)
  direccionGoogle: "Calle Arroyo Plaza, s/n, 18430 Torvizcón, Granada"
  codigoPostal: "18430"
  ciudad: "Torvizcón"
  provincia: "Granada"
  telefono: "+34 958 85 20 30"
  whatsapp: "+34 699 87 23 10"
  email: "josemanuel@asesoriasando.com"
  horario:                                 # CONFIRMAR los días (se ha supuesto de lunes a viernes)
    - "Lunes a viernes: 9:00 a 14:00 y 17:00 a 20:00"
  fichaGoogle: ""                          # PENDIENTE: enlace a la ficha de Google (cuando la tengáis)
  redes:                                   # Vacío = no se muestran
    linkedin: ""
    instagram: ""

cifras:                                    # Opcional: vacío = no se muestra. Solo datos reales.
  clientes: ""                             # ej.: "+350"
  valoracionGoogle: ""                     # ej.: "4,9" (la nota de vuestra ficha de Google)

clientes:
  tipos: ["Particulares", "Autónomos", "Pymes"]

# Opiniones de clientes: se muestran en «Quiénes somos» solo si hay alguna.
# Copiadlas de vuestra ficha de Google (solo opiniones reales y con permiso). Ejemplo:
#  - texto: "Muy buen trato y siempre al día con los plazos."
#    autor: "Nombre I."
#    tipo: "Autónomo"
opiniones: []

legal:                                     # PENDIENTE: datos para el aviso legal y la política de privacidad
  # Si es sociedad: "Inscrita en el Registro Mercantil de [provincia], tomo X, folio X, hoja X"
  registroMercantil: ""
  # Profesión colegiada: "Colegio de Economistas de [provincia], n.º de colegiado X"
  colegiacion: ""
  # Delegado de protección de datos (solo si lo tenéis designado): nombre y email
  delegadoProteccionDatos: ""
  # Si mediáis seguros: tipo de mediador y n.º de inscripción en el registro de la DGSFP (obligatorio)
  # Ej.: "Agente de seguros vinculado, inscrito en la DGSFP con la clave C0000X00000000"
  mediadorSeguros: ""
  fechaActualizacion: "2026-12-19"

fotos:                                     # Fotos opcionales: mientras estén vacías, no se muestran.
  oficina: ""      # Foto del interior de la oficina (horizontal). Sale en «Quiénes somos». Ej.: "/imagenes/oficina.jpg"
  fachada: ""      # Foto de la fachada o del portal, para encontraros. Sale en «Contacto».

# Equipo: se muestra en «Quiénes somos» solo si hay alguien. Ejemplo:
#  - nombre: "José Manuel ..."
#    cargo: "Asesor fiscal"
#    descripcion: "Una línea sobre la persona."
#    foto: "/imagenes/equipo-jose-manuel.jpg"
equipo: []

precios: ""                                # Opcional: "desde X €/mes"
---

# Datos por completar

Lo que falta (lo demás ya está con datos reales):

- [x] Nombre, año de fundación, dirección, teléfono, WhatsApp, email y horario
- [x] Servicios (8 áreas) y tipos de clientes
- [x] Logotipo (vectorial, alta calidad)
- [ ] Confirmar los días del horario (se ha puesto de lunes a viernes)
- [ ] Razón social y NIF/CIF (obligatorios en el aviso legal y la política de privacidad)
- [ ] Si mediáis seguros: número de inscripción como mediador (DGSFP), obligatorio en el aviso legal
- [ ] Revisión de los textos legales por un profesional
- [ ] Proveedor del correo electrónico (para la política de privacidad)
- [ ] Ficha de Google y redes sociales (opcional)
- [ ] Equipo, opiniones reales y cifras (opcional: si no hay, no se muestran)
- [ ] Historia de la asesoría (página «Quiénes somos», ahora texto provisional)
- [ ] Revisar las respuestas de las preguntas frecuentes (provisionales)
- [ ] Confirmar los compromisos que aparecen en la web: «respuesta en menos de 24 h» y «primera consulta sin compromiso»
- [ ] Fotos de la oficina y de la fachada (opcional)
- [ ] Revisar y aprobar los artículos de ejemplo del blog (están en borrador)
