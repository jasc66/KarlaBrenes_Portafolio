// Contenido del portafolio en un solo lugar. Editar aquí, no en los componentes.

export const perfil = {
  nombre: "Karla Brenes",
  nombreCompleto: "Karla Tatiana Brenes Campos",
  rol: "analista programadora Oracle",
  foto: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/karla.jpg-Z0FHaTH0kvkfTGdqwWmGfhIN70UDfl.jpeg",
  bajada:
    "Desarrollo y mantengo sistemas financieros en PL/SQL y Oracle Forms en Coopealianza desde 2021. Trabajo desde Pérez Zeledón.",
  objetivo:
    "Busco que los sistemas que mantengo sean estables y fáciles de usar: atiendo requerimientos, corrijo incidentes a tiempo y cuido que cada cambio llegue a producción sin sorpresas.",
  formaDeTrabajar: ["Trabajo en equipo", "Resolución de problemas", "Adaptabilidad", "Gestión del tiempo"],
  correo: "karlatatianabc@gmail.com",
  whatsapp: "50687213232",
  whatsappVisible: "8721-3232",
  linkedin: "https://www.linkedin.com/in/karlabrenescampos",
  instagram: "https://instagram.com/karlabrenescampos",
  ubicacion: "Daniel Flores, Pérez Zeledón",
}

export const ficha: { campo: string; valor: string }[] = [
  { campo: "nombre", valor: "Karla Tatiana Brenes Campos" },
  { campo: "puesto", valor: "Analista programadora" },
  { campo: "empresa", valor: "Coopealianza R.L." },
  { campo: "stack", valor: "PL/SQL · Oracle Forms · VB.NET" },
  { campo: "formación", valor: "Ing. en Sistemas, UNA" },
  { campo: "base", valor: "Pérez Zeledón, CR" },
]

export const experiencia = [
  {
    periodo: "2021 — hoy",
    entidad: "Coopealianza R.L.",
    puesto: "Analista programadora",
    descripcion:
      "Programación y gestión de requerimientos para los sistemas de la cooperativa. Mantenimiento de módulos en Oracle Forms y aplicaciones en Visual Basic .NET, y administración básica de IIS.",
    stack: ["PL/SQL", "Oracle Forms", "VB.NET", "IIS"],
  },
  {
    periodo: "2019 — 2020",
    entidad: "AVS Solutions",
    puesto: "Desarrolladora",
    descripcion:
      "Desarrollo de una aplicación móvil con patrón MVC para agilizar la toma de inventario y la consulta en tiempo real, integrando el consumo de web services.",
    stack: ["MVC", "Web services", "Móvil"],
  },
]

export const formacion = [
  {
    periodo: "2022 — hoy",
    institucion: "Universidad Estatal a Distancia (UNED)",
    titulo: "Licenciatura en Desarrollo de Aplicaciones Web",
    estado: "En curso",
  },
  {
    periodo: "2015 — 2020",
    institucion: "Universidad Nacional (UNA)",
    titulo: "Bachillerato en Ingeniería en Sistemas de Información",
    estado: "Completado",
  },
]

export const herramientas = [
  { nombre: "PL/SQL", contexto: "Uso diario en Coopealianza desde 2021" },
  { nombre: "Oracle Forms", contexto: "Desarrollo y mantenimiento de módulos en Coopealianza" },
  { nombre: "Visual Basic .NET", contexto: "Mantenimiento de aplicaciones en Coopealianza" },
  { nombre: "IIS", contexto: "Administración básica de sitios" },
  { nombre: "MVC y web services", contexto: "App móvil de inventario en AVS Solutions" },
  { nombre: "Scrum", contexto: "Certificaciones Scrum y Scrum Master, 2024" },
]

export const certificaciones = [
  { nombre: "Scrum Master", anio: "2024" },
  { nombre: "Scrum", anio: "2024" },
]

export const idiomas = [
  { nombre: "Español", nivel: "Nativo" },
  { nombre: "Inglés", nivel: "Intermedio (B1)" },
]

// Los teléfonos de las referencias se dan a solicitud (no se publican).
export const referencias = [
  { nombre: "Moisés Campos Abarca", puesto: "Analista programador Oracle", empresa: "MUCAP" },
  { nombre: "Olga Emilia Arias Leiva", puesto: "Analista programadora QA Oracle", empresa: "Coopealianza R.L." },
  { nombre: "Alonso Salguero Ceballos", puesto: "Desarrollador fullstack", empresa: "Dirección General de Servicio Civil" },
]

export const navegacion = [
  { href: "#experiencia", label: "Experiencia" },
  { href: "#formacion", label: "Formación" },
  { href: "#herramientas", label: "Herramientas" },
  { href: "#contacto", label: "Contacto" },
]
