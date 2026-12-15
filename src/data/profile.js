// ─────────────────────────────────────────────────────────────
//  Todo el contenido del portafolio vive aquí.
//  Edita este archivo: los componentes no necesitan cambios.
//  Las líneas marcadas con TODO son ejemplos que debes reemplazar.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Boris Avila',
  role: 'Desarrollador de software', // TODO: tu título, p. ej. “Desarrollador Full Stack”
  location: 'Tu ciudad, País', // TODO
  summary:
    'Construyo aplicaciones web rápidas, accesibles y fáciles de mantener. ' + // TODO
    'Me interesa transformar problemas reales en productos simples de usar.',
  about: [
    // TODO: 2–3 párrafos cortos sobre ti
    'Soy desarrollador con experiencia creando interfaces y servicios para la web. Disfruto trabajar de punta a punta: desde entender la necesidad hasta publicar y medir el resultado.',
    'Actualmente me enfoco en React, JavaScript y buenas prácticas de rendimiento y accesibilidad. Siempre estoy aprendiendo algo nuevo.',
  ],
  // Deja en '' cualquier enlace que no quieras mostrar.
  links: {
    email: 'tu-correo@ejemplo.com', // TODO
    github: 'https://github.com/tu-usuario', // TODO
    linkedin: 'https://www.linkedin.com/in/tu-usuario', // TODO
    cv: '', // TODO opcional: './cv.pdf' (coloca el archivo en /public)
  },
}

export const skills = [
  // TODO: ajusta los grupos y tecnologías
  { group: 'Frontend', items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'SQL'] },
  { group: 'Herramientas', items: ['Git', 'GitHub', 'Vite', 'Figma'] },
]

export const projects = [
  // TODO: reemplaza estos proyectos de ejemplo por los tuyos.
  {
    title: 'Proyecto de ejemplo 1',
    description:
      'Describe en una o dos frases qué problema resuelve y cuál fue tu aporte.',
    tags: ['React', 'CSS'],
    repo: 'https://github.com/tu-usuario/proyecto-1',
    demo: '',
  },
  {
    title: 'Proyecto de ejemplo 2',
    description:
      'Aplicación con API propia. Menciona un resultado concreto: rendimiento, usuarios o tiempo ahorrado.',
    tags: ['Node.js', 'Express', 'SQL'],
    repo: 'https://github.com/tu-usuario/proyecto-2',
    demo: '',
  },
  {
    title: 'Proyecto de ejemplo 3',
    description:
      'Proyecto personal para aprender algo nuevo. Cuenta qué aprendiste.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    repo: 'https://github.com/tu-usuario/proyecto-3',
    demo: 'https://tu-usuario.github.io/proyecto-3/',
  },
]

export const experience = [
  // TODO: tu experiencia (o educación), de la más reciente a la más antigua
  {
    period: '2024 — Actualidad',
    role: 'Desarrollador',
    org: 'Empresa',
    detail: 'Qué hiciste y qué impacto tuvo, en una o dos líneas.',
  },
  {
    period: '2022 — 2024',
    role: 'Estudios / Puesto anterior',
    org: 'Institución',
    detail: 'Logros relevantes para el puesto que buscas.',
  },
]
