export type Lang = 'vi' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedString {
  vi: string;
  en: string;
}

export interface StatItem {
  value: string;
  label: LocalizedString;
}

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail' | 'scholar' | 'globe' | 'phone';
}

export interface ExpertisePillar {
  index: string;
  title: string;
  command: string;
  items: LocalizedString[];
  modules: string[];
}

export interface SkillGroup {
  category: LocalizedString;
  command: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  client: string;
  year: string;
  status: 'active' | 'archived' | 'research';
  summary: LocalizedString;
  tech: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: LocalizedString;
  organization: string;
  location?: LocalizedString;
  description: LocalizedString;
  tags?: string[];
}

export interface ProfileData {
  name: string;
  displayName: string;
  username: string;
  hostname: string;
  domain: string;
  email: string;
  phone: string;
  location: LocalizedString;
  availability: LocalizedString;
  tagline: LocalizedString;
  heroHeadline: LocalizedString;
  bio: LocalizedString[];
  certifications: LocalizedString[];
  languages: LocalizedString[];
  researchInterests: LocalizedString[];
  stats: StatItem[];
  expertise: ExpertisePillar[];
  asciiBadge: string[];
  socials: SocialLink[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: ExperienceItem[];
}

export interface ArticleMeta {
  slug: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  date: string;
  updated?: string;
  category: LocalizedString;
  tags: string[];
  readTimeMin: number;
  featured?: boolean;
  citation?: string;
  fileVi: string;
  fileEn: string;
}
