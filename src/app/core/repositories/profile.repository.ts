import { Job, SkillCategory } from '@core/models/profile.model';

export abstract class ProfileRepository {
  /** Most recent first. */
  abstract getJobs(): readonly Job[];
  abstract getSkillCategories(): readonly SkillCategory[];
}
