// ─────────────────────────────────────────────────────────────
//  Todo el contenido del portafolio vive aquí.
//  Edita este archivo: los componentes no necesitan cambios.
// ─────────────────────────────────────────────────────────────

const GH = 'https://github.com/borisavila539'

export const profile = {
  name: 'Boris Avila',
  role: 'Ingeniero en Sistemas · Líder técnico Mobile & Web',
  location: 'Honduras',
  summary:
    'Lidero equipos que construyen aplicaciones móviles y web para digitalizar y automatizar ' +
    'procesos empresariales, con React Native, React, .NET y SQL Server.',
  about: [
    'Soy Ingeniero en Sistemas con experiencia en desarrollo y liderazgo técnico de equipos de aplicaciones móviles y web, enfocado en la digitalización y automatización de procesos empresariales.',
    'Me especializo en React Native, React, .NET y bases de datos SQL, y trabajo con Claude para acelerar el desarrollo. Me oriento a la mejora continua, la eficiencia operativa y a soluciones alineadas con los objetivos del negocio.',
    'Coordino con áreas como producción, finanzas, crédito y proveedores para levantar requerimientos y convertirlos en herramientas que reducen el trabajo manual.',
  ],
  // Deja en '' cualquier enlace que no quieras mostrar.
  links: {
    email: 'borisavila539@gmail.com',
    github: GH,
    linkedin: '', // opcional: 'https://www.linkedin.com/in/tu-usuario'
    cv: '', // opcional: './cv.pdf' (coloca el archivo en /public)
  },
}

// kind: 'tech' muestra los nombres como etiquetas de código y evita que el
// traductor del navegador los cambie; 'soft' los muestra como texto normal.
export const skills = [
  { group: 'Móvil y web', kind: 'tech', items: ['React Native', 'React', 'JavaScript', 'TypeScript'] },
  { group: 'Backend', kind: 'tech', items: ['C#', '.NET', '.NET Core', 'APIs REST', 'IIS'] },
  { group: 'Datos y ERP', kind: 'tech', items: ['SQL Server', 'Microsoft Dynamics AX 2012 R3'] },
  { group: 'Herramientas', kind: 'tech', items: ['Git', 'GitHub', 'Claude'] },
  {
    group: 'Liderazgo',
    kind: 'soft',
    items: [
      'Liderazgo técnico',
      'Gestión de equipos',
      'Levantamiento de requerimientos',
      'Automatización de procesos',
      'Mentoría',
    ],
  },
  { group: 'Idiomas', kind: 'soft', items: ['Español: nativo', 'Inglés: básico'] },
]

export const projects = [
  {
    title: 'Trazabilidad de materia prima en bodega',
    role: 'Tech Lead / Desarrollador',
    description:
      'Aplicación móvil y web para el control de materia prima en recepción, almacenamiento y despacho. ' +
      'Lideré la definición técnica y la coordinación con bodega: mejor trazabilidad, menos errores operativos ' +
      'y mayor control de inventarios.',
    tags: ['React Native', 'React', '.NET', 'SQL Server'],
    links: [
      { label: 'App móvil', href: `${GH}/WMSAPP` },
      { label: 'Web', href: `${GH}/wms-web` },
      { label: 'API', href: `${GH}/WMS_API` },
    ],
  },
  {
    title: 'Digitalización de auditorías de calidad',
    role: 'Tech Lead / Desarrollador',
    description:
      'Aplicación para auditar la calidad de materia prima y producto final, con inspecciones visuales y pruebas. ' +
      'Lideré la definición del flujo de auditoría y la estandarización de registros, con información inmediata ' +
      'para el área de calidad.',
    tags: ['React Native', '.NET', 'SQL Server'],
    links: [
      { label: 'Calidad de pantalón', href: `${GH}/PantQualityV1` },
      { label: 'Auditoría de telas', href: `${GH}/Auditelas` },
    ],
  },
  {
    title: 'Gira: gastos de viaje',
    role: 'Desarrollador',
    description:
      'App móvil para registrar viajes y gastos de viaje, con historial, captura con cámara y registros ' +
      'pendientes de sincronizar, conectada a una API en .NET con catálogos de empresas, monedas y tipos de gasto.',
    tags: ['React Native', 'Expo', '.NET', 'C#'],
    links: [
      { label: 'App', href: `${GH}/Gira-App` },
      { label: 'API', href: `${GH}/ApiGiraAsesor` },
    ],
  },
  {
    title: 'API de finanzas',
    role: 'Desarrollador',
    description:
      'API para procesos financieros: conciliación bancaria, facturas y notificaciones de pago a proveedores, ' +
      'comprobantes de retención en PDF y envío de correos.',
    tags: ['C#', '.NET'],
    links: [{ label: 'Código', href: `${GH}/FinanzasAPI` }],
  },
]

export const experience = [
  {
    period: 'Sep 2022 — Actualidad',
    role: 'Ingeniero en Sistemas',
    org: 'Intermoda SA de CV',
    highlights: [
      'Lidero un equipo de desarrollo de aplicaciones móviles y web para digitalizar y automatizar procesos.',
      'Planifico, asigno y doy seguimiento a las tareas del equipo, cuidando tiempos y calidad.',
      'Desarrollo y mantengo apps móviles en React Native y aplicaciones web en React y .NET.',
      'Levanto requerimientos con producción, finanzas, crédito y proveedores.',
      'Implemento automatizaciones que redujeron tareas manuales y creo reportes para la toma de decisiones.',
      'Mejoro procesos en Microsoft Dynamics AX 2012 R3.',
    ],
  },
]

export const education = [
  {
    period: '2016 — 2022',
    role: 'Licenciatura en Ingeniería en Sistemas',
    org: 'UNAH-VS',
  },
  {
    period: '2013 — 2015',
    role: 'Bachiller en Ciencias y Letras / Técnico en Computación',
    org: 'INTAE',
  },
]
