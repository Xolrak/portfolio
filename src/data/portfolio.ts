export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  status: 'active' | 'concluded';
  context?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Carlos Castañeda',
  shortName: 'carlos.casta',
  role: 'Desarrollador Full Stack',
  headline: 'Carlos Castañeda',
  summary:
    'Desarrollo backend, APIs y aplicaciones web desde Valencia. Enfocado en arquitectura limpia, bases de datos y herramientas prácticas.',
  email: 'carloscasta.dev@gmail.com',
  githubUrl: 'https://github.com/Xolrak',
  cvUrl: '/cv.pdf',
} as const;

export const PROJECTS: Project[] = [
  {
    title: 'Deal Game Alert',
    description:
      'Bot automatizado para la monitorización y notificación de ofertas de videojuegos en tiempo real.',
    tags: ['Python', 'SQLite'],
    githubUrl: 'https://github.com/Xolrak/Deal-Game-Alert',
    status: 'active',
    context: 'Bot · Automatización',
  },
  {
    title: 'Roig Arena — Sistema de tickets',
    description:
      'Aplicación para la simulación y gestión integral de compra de entradas, desarrollada en 2º de DAW.',
    tags: ['PHP / Laravel', 'MySQL', 'Docker'],
    githubUrl: 'https://github.com/Xolrak/Roig-Arena',
    status: 'concluded',
    context: '2º DAW',
  },
  {
    title: 'Smart Nav Scroll',
    description:
      'Plugin ligero para WordPress que oculta y muestra la navegación según la dirección del scroll.',
    tags: ['WordPress', 'JavaScript'],
    githubUrl: 'https://github.com/Xolrak/Smart-Nav-Scroll',
    status: 'concluded',
    context: 'WordPress',
  },
  {
    title: 'Feria VLC',
    description:
      'Sistema de gestión y consulta de eventos para la Feria de Valencia, desarrollado en 1º de DAW.',
    tags: ['Python', 'MJML', 'MySQL', 'Docker'],
    githubUrl: 'https://github.com/Xolrak/feria_vlc',
    status: 'concluded',
    context: '1º DAW',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend',
    items: ['Python', 'PHP / Laravel', 'Java', 'Scripting (Bash / PowerShell)'],
  },
  {
    category: 'Bases de Datos',
    items: ['PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker / Contenedores', 'Git / GitHub Actions', 'Linux'],
  },
];