export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "Web App" | "AI & ML" | "Mobile" | "Web & Education App" | "Financial & Data Analytics" | "Data Science & Machine Learning" | string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  metrics?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  highlights?: string[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: number; // 1-100
    iconName?: string;
    years: string;
    description: string;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: "Full-time" | "Contract" | "Freelance" | "Internship" | "Part-time" | "Organization" | string;
  description: string;
  achievements: string[];
  skillsUsed: string[];
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  instagram?: string;
  availability: string;
  hourlyRate: string;
  avatarUrl?: string;
  stats: {
    yearsExp: string;
    projectsCompleted: string;
    satisfiedClients: string;
    codeCommits: string;
  };
}

export interface EstimateResult {
  estimatedDuration: string;
  recommendedTechStack: string[];
  complexityScore: number;
  deliverables: string[];
  summary: string;
}

export type Language = "id" | "en";
