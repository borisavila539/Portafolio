// ─────────────────────────────────────────────────────────────
//  Todo el contenido del portafolio vive aquí.
//  Edita este archivo: los componentes no necesitan cambios.
//  En los textos, **así** se muestra en negrita.
// ─────────────────────────────────────────────────────────────

const GH = 'https://github.com/borisavila539'

export const profile = {
  name: 'Boris Ávila',
  logo: 'BorisÁvila',
  avatar: './foto.jpg', // foto en /public
  greeting: 'Hola, mi nombre es',
  // Frase del encabezado: el prefijo queda fijo y las palabras se van escribiendo.
  typedPrefix: 'Lidero equipos que',
  typedWords: [
    'digitalizan auditorías de calidad.',
    'rastrean materia prima en bodega.',
    'automatizan procesos.',
    'construyen apps móviles y web.',
  ],
  lead:
    'Ingeniero en Sistemas y **líder técnico de desarrollo mobile & web**. Construyo apps con ' +
    '**React Native** y **React**, APIs en **.NET** y bases de datos **SQL Server** para digitalizar ' +
    'y automatizar procesos empresariales.',
  about: [
    'Soy Ingeniero en Sistemas con experiencia en desarrollo y liderazgo técnico de equipos de aplicaciones móviles y web, enfocado en la **digitalización y automatización de procesos empresariales**.',
    'Me especializo en React Native, React, .NET y bases de datos SQL, y trabajo con **Claude** para acelerar el desarrollo (vibe coding). Me oriento a la mejora continua, la eficiencia operativa y a crear soluciones tecnológicas alineadas con los objetivos del negocio.',
    'Disfruto trabajar de cerca con las áreas de producción, finanzas, crédito y bodega para entender sus problemas y convertirlos en herramientas que la gente realmente usa.',
  ],
  stats: [
    { value: '4+', label: 'años desarrollando software empresarial' },
    { value: 'Lead', label: 'de un equipo de desarrollo mobile y web' },
    { value: '25+', label: 'repositorios públicos en GitHub' },
  ],
  // Deja en '' cualquier enlace que no quieras mostrar.
  links: {
    email: 'borisavila539@gmail.com',
    github: GH,
    linkedin: '', // opcional: 'https://www.linkedin.com/in/tu-usuario'
  },
}

export const experience = [
  {
    period: 'Sep 2022 — Actualidad',
    role: 'Ingeniero en Sistemas · Líder Técnico',
    org: 'Intermoda SA de CV',
    highlights: [
      'Lidero un equipo que desarrolla aplicaciones móviles y web para digitalizar y automatizar procesos empresariales.',
      'Planifico, asigno y doy seguimiento a las tareas del equipo para cumplir con los tiempos y la calidad.',
      'Diseño soluciones técnicas alineadas a los objetivos del negocio.',
      'Desarrollo y mantengo apps móviles en React Native y aplicaciones web en React y .NET.',
      'Levanto requerimientos con producción, finanzas, crédito y proveedores.',
      'Implementé automatizaciones que optimizaron procesos internos y redujeron tareas manuales.',
      'Gestiono bases de datos y creo reportes estratégicos para la toma de decisiones.',
      'Impulso la mejora continua de procesos en Microsoft Dynamics AX 2012 R3.',
    ],
  },
]

export const education = [
  { period: '2016 — 2022', title: 'Licenciatura en Ingeniería en Sistemas', org: 'UNAH-VS' },
  { period: '2013 — 2015', title: 'Bachiller en Ciencias y Letras / Técnico en Computación', org: 'INTAE' },
]

// kind: 'tech' evita que el traductor del navegador cambie los nombres;
// 'soft' se traduce normalmente.
export const skills = [
  { icon: '📱', group: 'Mobile y frontend', kind: 'tech', items: ['React Native', 'React JS', 'TypeScript', 'JavaScript'] },
  {
    icon: '⚙️',
    group: 'Backend y datos',
    kind: 'tech',
    items: ['C#', '.NET / .NET Core', 'APIs REST', 'Publicación en IIS', 'SQL Server'],
  },
  { icon: '🧰', group: 'ERP y herramientas', kind: 'tech', items: ['Dynamics AX 2012 R3', 'Odoo', 'Python', 'Claude', 'Git / GitHub'] },
  {
    icon: '🤝',
    group: 'Liderazgo',
    kind: 'soft',
    items: ['Liderazgo técnico', 'Gestión de equipos', 'Levantamiento de requerimientos', 'Mentoría', 'Automatización de procesos'],
  },
]

// layout: 'wide' ocupa las dos columnas en escritorio.
// links: deja [] para no mostrar enlaces de código.
export const projects = [
  {
    icon: '📦',
    kind: 'Móvil · Web · API',
    layout: 'wide',
    title: 'Control y trazabilidad de materia prima en bodega',
    role: 'Tech Lead / Desarrollador',
    description:
      'Aplicación móvil y web para el control y tracking de materia prima en los procesos de recepción, almacenamiento y despacho. Lideré la definición técnica y la coordinación con el área de bodega, mejorando la trazabilidad, reduciendo errores operativos y optimizando el control de inventarios.',
    tags: ['React Native', 'React JS', '.NET', 'SQL Server'],
    links: [
      { label: 'App', href: `${GH}/WMSAPP` },
      { label: 'Web', href: `${GH}/wms-web` },
    ],
  },
  {
    icon: '🧵',
    kind: 'Móvil · Web · API',
    title: 'Digitalización de auditorías de calidad',
    role: 'Tech Lead / Desarrollador',
    description:
      'Aplicación para digitalizar auditorías de calidad de producto y materia prima, con inspecciones visuales y pruebas de calidad. Lideré la definición del flujo de auditoría y la estandarización de los registros, logrando mayor control, trazabilidad e información inmediata para el área de calidad.',
    tags: ['React Native', '.NET', 'SQL Server'],
    links: [
      { label: 'PantQuality', href: `${GH}/PantQualityV1` },
      { label: 'Auditelas', href: `${GH}/Auditelas` },
      { label: 'CalidadWeb', href: `${GH}/CalidadWeb` },
    ],
  },
  {
    icon: '🧳',
    kind: 'Móvil · API',
    title: 'Gira: gastos de viaje',
    description:
      'App móvil para registrar viajes y gastos de viaje, con historial, captura con cámara y registros pendientes de sincronizar, conectada a una API en .NET con catálogos de empresas, monedas y tipos de gasto.',
    tags: ['React Native', 'Expo', 'C#', '.NET'],
    links: [
      { label: 'App', href: `${GH}/Gira-App` },
      { label: 'Gira', href: `${GH}/Gira` },
    ],
  },
  {
    icon: '📊',
    kind: 'Web · API',
    layout: 'wide',
    title: 'Plataforma web del área de Finanzas',
    description:
      'Aplicación web para el área de Finanzas que consulta los datos de Microsoft Dynamics AX sin modificarlos, a través de una API propia en .NET 8, y exporta cada reporte a Excel y PDF.',
    modules: [
      {
        name: 'Ventas',
        detail: 'conciliación del auxiliar de clientes contra contabilidad, con indicadores, detalle por cliente y vencimientos.',
      },
      {
        name: 'Compras',
        detail: 'antigüedad de saldos de proveedores por períodos de 30, 60 y 90 días, con los mismos resultados que el reporte de AX.',
      },
      { name: 'Contabilidad', detail: 'libro mayor, libro diario y folios de libros contables.' },
    ],
    tags: ['React', 'TypeScript', '.NET 8', 'SQL Server', 'Dynamics AX'],
    links: [],
  },
  {
    icon: '💰',
    kind: 'API',
    title: 'Finanzas API',
    description:
      'API en .NET para procesos financieros: conciliación bancaria, facturas y notificaciones de pago a proveedores, comprobantes de retención en PDF y envío de correos.',
    tags: ['C#', '.NET', 'SQL Server'],
    links: [],
  },
  {
    icon: '🔄',
    kind: 'Integración',
    title: 'Integración Odoo → SQL Server',
    description:
      'Scripts en Python que sincronizan el inventario y las ventas de punto de venta desde Odoo hacia SQL Server mediante XML-RPC, orquestados con Prefect.',
    tags: ['Python', 'Odoo', 'SQL Server', 'Prefect'],
    links: [],
  },
]

export const github = {
  user: 'borisavila539',
  count: 6,
  // Repositorios que no se muestran en “Actividad reciente”.
  hidden: ['Portafolio', 'ConciliacionReact', 'WMS_API', 'FinanzasAPI', 'ApiGiraAsesor', 'OdooUnikFashion'],
}
