export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'other';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Technology {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
  icon?: string;
  color?: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    bio: string;
    email: string;
    location: string;
    avatar?: string;
  };
  socialLinks: SocialLink[];
  skills: Skill[];
  technologies: Technology[];
  projects: Project[];
  experience?: Array<{
    company: string;
    position: string;
    period: string;
    description: string[];
  }>;
}

