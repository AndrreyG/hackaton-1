
export interface Project {
  title: string;
  description: string;
  tags: string[];
}

export interface Skill {
  name: string;
  level: string;
  category: 'Language' | 'Frontend' | 'Core';
}

export interface Language {
  name: string;
  proficiency: string;
}
