export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  heroImage: string;
  problemStatement: string;
  solution: string;
  features: string[];
  architectureOverview: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  achievements: string[];
  tags: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  content: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
}

export interface TechSkill {
  name: string;
  proficiency: number; // 0 to 100
  category: "Frontend" | "Backend" | "Programming Languages" | "AI" | "Databases" | "Cloud" | "DevOps" | "Tools";
  badge?: string;
}
