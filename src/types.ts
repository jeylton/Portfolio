export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  status: "Functional Prototype" | "Working Platform" | "Prototype in Development" | "Research & Prototype Phase";
  features?: string[];
  githubUrl?: string;
  demoUrl?: string;
  image: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: "Mobile" | "Backend" | "Database" | "Design" | "AI & Tools" | "Language";
  icon?: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  description: string;
  keyAchievements?: string[];
}

export interface Stat {
  label: string;
  value: string;
  description: string;
}
