export type SkillLevel = 'basic' | 'intermediate' | 'advanced';

export const SKILL_LEVELS: readonly SkillLevel[] = ['basic', 'intermediate', 'advanced'];

export interface Skill {
  readonly name: string;
  readonly level: SkillLevel;
}

export interface SkillCategory {
  readonly id: string;
  readonly skills: readonly Skill[];
}

export interface Screenshot {
  readonly id: string;
  readonly src: string;
}

/** Facts only. Role, period and description are translated texts under `experience.<id>`. */
export interface Job {
  readonly id: string;
  readonly company: string;
  readonly technologies: readonly string[];
  readonly screenshots: readonly Screenshot[];
}
