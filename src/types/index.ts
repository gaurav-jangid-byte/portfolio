export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept' | 'Prototype';

export type ProjectCategory = 'all' | 'android' | 'web' | 'ai';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'android' | 'web' | 'ai';
  status: ProjectStatus;
  summary: string;
  description: string;
  techStack: string[];
  features: string[];
  architecture: {
    frontend?: string;
    backend?: string;
    database?: string;
    connectivity?: string;
    aiEngine?: string;
  };
  challengesAndLearnings: string[];
  mockUiType: 'fleetmgr' | 'copivo' | 'airmouse' | 'gx1' | 'jobagent' | 'chronos' | 'gym';
  githubUrl?: string; // Optional real link or placeholder
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  iconName: string;
  category: 'programming' | 'mobile' | 'backend' | 'ai' | 'tools';
  tag: 'Core' | 'Applied' | 'Exploring';
  usedIn: string; // e.g. "AirMouse, Copivo"
  description: string;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface JourneyStep {
  step: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  icon: string;
}
