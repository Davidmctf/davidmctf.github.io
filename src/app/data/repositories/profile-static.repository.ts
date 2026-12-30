import { Service } from '@angular/core';
import { Job, Skill, SkillCategory, SkillLevel } from '@core/models/profile.model';
import { ProfileRepository } from '@core/repositories/profile.repository';

const skill =
  (level: SkillLevel) =>
  (name: string): Skill => ({ name, level });
const basic = skill('basic');
const intermediate = skill('intermediate');
const advanced = skill('advanced');

const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'backend',
    skills: [
      advanced('NestJS · TypeScript'),
      advanced('Node.js · JavaScript'),
      advanced('Laravel · Symfony · PHP'),
      intermediate('Python · FastAPI · Flask'),
      intermediate('Rust'),
      intermediate('C# · .NET'),
    ],
  },
  {
    id: 'frontend',
    skills: [
      advanced('Angular'),
      advanced('Next.js · React'),
      advanced('TypeScript'),
      advanced('Blade · Laravel Mix'),
      advanced('CSS · SCSS'),
      basic('Vue.js'),
    ],
  },
  {
    id: 'databases',
    skills: [
      advanced('PostgreSQL (pgvector)'),
      advanced('MongoDB Atlas'),
      intermediate('SQL Server · MySQL · Redis'),
      intermediate('SQLite'),
    ],
  },
  {
    id: 'cloud',
    skills: [
      advanced('Docker'),
      advanced('Git'),
      intermediate('AWS · CI/CD'),
      intermediate('Azure DevOps'),
      basic('GCP'),
    ],
  },
  {
    id: 'ai',
    skills: [
      intermediate('Claude AI · Gemini · LangGraph'),
      intermediate('Copilot · Copilot Azure Agents'),
    ],
  },
  { id: 'ecommerce', skills: [intermediate('Shopify Dev, Admin & Liquid')] },
  { id: 'mobile', skills: [intermediate('Kotlin · Jetpack Compose')] },
];

const JOBS: readonly Job[] = [
  {
    id: 'licorera',
    company: 'Grupo Licorera del Sur',
    technologies: [
      'PHP',
      'Symfony',
      'Twig',
      'Stimulus',
      'Flutter',
      'Angular',
      'TypeScript',
      'Rust',
      'Node WebSockets',
      'Docker',
      'Linux Server',
      'Windows Server 2022',
    ],
    screenshots: [],
  },
  {
    id: 'mobiik',
    company: 'mobiik',
    technologies: [
      '.NET 8',
      'Azure Functions',
      'Azure App Services',
      'Azure SQL Server',
      'Entity Framework Core',
      'Azure DevOps',
      'Angular',
      'TypeScript',
      'Docker',
    ],
    screenshots: [],
  },
  {
    id: 'rocket',
    company: 'The Rocket Code',
    technologies: [
      'NestJS',
      'Next.js',
      'React',
      'Angular',
      'LangGraph',
      'Claude AI',
      'Gemini',
      'PostgreSQL (pgvector)',
      'MongoDB Atlas',
      'Shopify',
      'AWS',
      'Rust',
      'Python',
    ],
    screenshots: [],
  },
  {
    id: 'blife',
    company: 'BLIFE',
    technologies: [
      'NestJS',
      'GraphQL',
      'NATS',
      'MongoDB',
      'Angular',
      'Flask',
      'Python',
      'AWS',
      'Docker',
      'GitHub Actions',
    ],
    screenshots: [
      { id: 'app', src: 'images/blife-app.webp' },
      { id: 'erp', src: 'images/blife-erp.webp' },
    ],
  },
  {
    id: 'midoc',
    company: 'MIDOCONLINE',
    technologies: [
      'Laravel 11',
      'MySQL',
      'PostgreSQL',
      'Angular',
      'React',
      'Blade',
      'Docker',
      'AWS',
    ],
    screenshots: [{ id: 'home', src: 'images/midoconline-home.webp' }],
  },
  {
    id: 'skytex',
    company: 'Skytex México',
    technologies: [
      'Angular',
      'Laravel',
      'Node.js',
      'Kotlin',
      'Jetpack Compose',
      'Docker',
      'Ubuntu',
      'Pusher',
      'WebSockets',
    ],
    screenshots: [
      { id: 'skynet', src: 'images/skytex-skynet.webp' },
      { id: 'invoicehub', src: 'images/skytex-invoicehub.webp' },
      { id: 'login', src: 'images/skytex-login.webp' },
    ],
  },
  {
    id: 'veterinaria',
    company: 'Veterinaria Contla',
    technologies: ['Laravel'],
    screenshots: [{ id: 'login', src: 'images/veterinaria-contla.webp' }],
  },
];

@Service()
export class ProfileStaticRepository implements ProfileRepository {
  getJobs(): readonly Job[] {
    return JOBS;
  }

  getSkillCategories(): readonly SkillCategory[] {
    return SKILL_CATEGORIES;
  }
}
