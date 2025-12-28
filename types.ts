
export type Locale = 'en' | 'vi';

export interface Profile {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  avatarUrl: string;
  pdfUrl: string;
  socials: { platform: string; url: string }[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  order: number;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
  description: string;
  order: number;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Technical' | 'Soft' | 'Tools';
  level: number; // 1-5
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  tags: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  link: string;
}

export interface CVData {
  profile: Profile;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certificates: Certificate[];
}

export interface VisitLog {
  id: string;
  timestamp: number;
  ip: string;
  browser: string;
  os: string;
  device: string;
  location?: string;
}

export type AdminTab = 'profile' | 'experience' | 'education' | 'skills' | 'projects' | 'certificates' | 'analytics';
