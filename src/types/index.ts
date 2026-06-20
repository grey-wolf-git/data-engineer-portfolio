export interface Skill {
  name: string;
  icon: string; // Name of Lucide icon
  level?: number; // 0-100
  category: 'languages' | 'processing' | 'streaming' | 'orchestration' | 'databases' | 'cloud';
  description?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
  color: 'cyan' | 'purple' | 'emerald';
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'streaming' | 'orchestration' | 'cloud' | 'analytics';
  tech: string[];
  metrics: ProjectMetric[];
  architecture?: string; // Textual description of how data flows
  github?: string;
  liveUrl?: string;
}
