import { PRESET_COUNTRIES, type CountryPreset } from './presets';
import type { JobFilters } from '../hooks/useJobMatrixState';

export interface PersonaPreset {
  id: string;
  name: {
    en: string;
    fr: string;
    ar: string;
  };
  description: {
    en: string;
    fr: string;
    ar: string;
  };
  iconName: 'Code' | 'Layers' | 'Cpu' | 'Smartphone' | 'Cloud';
  tag: string;
  keywords: string[];
  countryIds: string[];
  filters: Partial<JobFilters>;
}

export const PERSONA_PRESETS: PersonaPreset[] = [
  {
    id: 'frontend',
    name: {
      en: 'Frontend Specialist',
      fr: 'Spécialiste Frontend',
      ar: 'مطور واجهات أمامية',
    },
    description: {
      en: 'React, Next.js, TypeScript & modern UI',
      fr: 'React, Next.js, TypeScript & interfaces modernes',
      ar: 'React و Next.js و TypeScript وتصميم الواجهات',
    },
    iconName: 'Code',
    tag: 'Popular',
    keywords: ['React Developer', 'Frontend Engineer', 'Next.js Developer', 'Senior Frontend Engineer'],
    countryIds: ['us', 'gb', 'de', 'ma'],
    filters: {
      workTypes: { remote: true, hybrid: true, onsite: false },
      datePosted: 'pastWeek',
      titleOnly: false,
    },
  },
  {
    id: 'fullstack',
    name: {
      en: 'Full-Stack Engineer',
      fr: 'Ingénieur Full-Stack',
      ar: 'مهندس فول ستاك',
    },
    description: {
      en: 'Node.js, TypeScript, React & Cloud architectures',
      fr: 'Node.js, TypeScript, React & architectures Cloud',
      ar: 'Node.js و TypeScript و React وبنية السحابة',
    },
    iconName: 'Layers',
    tag: 'High Demand',
    keywords: ['Full Stack Engineer', 'Node.js Developer', 'Software Engineer', 'Full Stack Developer'],
    countryIds: ['us', 'ca', 'gb', 'nl'],
    filters: {
      workTypes: { remote: true, hybrid: false, onsite: false },
      datePosted: 'pastWeek',
      titleOnly: false,
    },
  },
  {
    id: 'ai_data',
    name: {
      en: 'AI & Data Engineer',
      fr: 'Ingénieur IA & Données',
      ar: 'مهندس ذكاء اصطناعي وبيانات',
    },
    description: {
      en: 'LLMs, PyTorch, Python & Machine Learning Pipelines',
      fr: 'LLM, PyTorch, Python & pipelines de Machine Learning',
      ar: 'نماذج الذكاء الاصطناعي وبايثون وتعلم الآلة',
    },
    iconName: 'Cpu',
    tag: 'Trending',
    keywords: ['AI Engineer', 'Machine Learning Engineer', 'LLM Engineer', 'Python Engineer'],
    countryIds: ['us', 'gb', 'de', 'ae'],
    filters: {
      workTypes: { remote: true, hybrid: true, onsite: false },
      datePosted: 'pastWeek',
      titleOnly: false,
    },
  },
  {
    id: 'mobile',
    name: {
      en: 'Mobile App Engineer',
      fr: 'Ingénieur Mobile',
      ar: 'مطور تطبيقات هواتف',
    },
    description: {
      en: 'React Native, Flutter, iOS & Android development',
      fr: 'React Native, Flutter, iOS & développement Android',
      ar: 'React Native و Flutter وتطبيقات iOS وأندرويد',
    },
    iconName: 'Smartphone',
    tag: 'Mobile',
    keywords: ['React Native Developer', 'Mobile Engineer', 'iOS Developer', 'Flutter Developer'],
    countryIds: ['us', 'ca', 'fr', 'gb'],
    filters: {
      workTypes: { remote: true, hybrid: false, onsite: false },
      datePosted: 'pastWeek',
      titleOnly: false,
    },
  },
  {
    id: 'devops',
    name: {
      en: 'DevOps & Cloud SRE',
      fr: 'DevOps & Ingénieur Cloud',
      ar: 'مهندس سحابة و DevOps',
    },
    description: {
      en: 'Kubernetes, Terraform, AWS, Docker & CI/CD',
      fr: 'Kubernetes, Terraform, AWS, Docker & intégration continue',
      ar: 'كوبيرنيتس و AWS وتيرافرم والبنية التحتية',
    },
    iconName: 'Cloud',
    tag: 'Enterprise',
    keywords: ['DevOps Engineer', 'Cloud Engineer', 'Site Reliability Engineer', 'Platform Engineer'],
    countryIds: ['us', 'de', 'nl', 'gb'],
    filters: {
      workTypes: { remote: true, hybrid: true, onsite: false },
      datePosted: 'pastWeek',
      titleOnly: false,
    },
  },
];

export function getCountriesForPersona(countryIds: string[]): CountryPreset[] {
  return countryIds
    .map((id) => PRESET_COUNTRIES.find((c) => c.id === id))
    .filter((c): c is CountryPreset => Boolean(c));
}
