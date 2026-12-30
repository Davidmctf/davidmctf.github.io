export type PlatformId = 'copilot' | 'claude' | 'cursor' | 'cli' | 'opencode';

export interface Platform {
  id: PlatformId;
  icon: string;
  /** Lowest and highest percentage; equal when it is a single figure. */
  tokenReduction: readonly [number, number];
  contextContinuity: number;
}

/** In the order of `analysis.platforms` in the translation files. */
export const PLATFORMS: readonly Platform[] = [
  { id: 'copilot', icon: 'fa-github', tokenReduction: [35, 40], contextContinuity: 95 },
  { id: 'claude', icon: 'fa-claude', tokenReduction: [42, 42], contextContinuity: 98 },
  { id: 'cursor', icon: 'arrow_selector_tool', tokenReduction: [38, 38], contextContinuity: 96 },
  { id: 'cli', icon: 'terminal', tokenReduction: [45, 45], contextContinuity: 97 },
  { id: 'opencode', icon: 'code_blocks', tokenReduction: [40, 50], contextContinuity: 99 },
];

export const formatRange = ([low, high]: readonly [number, number]): string =>
  low === high ? `${low}%` : `${low}-${high}%`;
