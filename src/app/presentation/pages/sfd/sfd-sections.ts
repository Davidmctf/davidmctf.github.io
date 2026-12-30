/** Sections in page order, which is also the order of `index.items` in the translation files. */
export const SFD_SECTIONS = [
  { id: 'intro-example', icon: 'rocket_launch' },
  { id: 'introduction', icon: 'lightbulb' },
  { id: 'analysis', icon: 'monitoring' },
  { id: 'dictionary', icon: 'menu_book' },
  { id: 'technical-docs', icon: 'architecture' },
  { id: 'universal-agent-rules', icon: 'gavel' },
  { id: 'agent-config', icon: 'settings' },
  { id: 'agents-examples', icon: 'smart_toy' },
] as const;

export type SfdSectionId = (typeof SFD_SECTIONS)[number]['id'];
