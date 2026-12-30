import { Component, computed, input } from '@angular/core';
import { SFD_SECTIONS, SfdSectionId } from './sfd-sections';

@Component({
  selector: 'app-section-heading',
  host: { class: 'mb-12 flex flex-col items-center gap-5 text-center' },
  template: `
    <span
      class="grid size-14 place-items-center rounded-2xl bg-(--sfd-accent) text-(--sfd-from) shadow-[0_0_30px_var(--sfd-glow)]"
      aria-hidden="true"
    >
      <span class="material-symbols-outlined text-3xl!">{{ icon() }}</span>
    </span>
    <h2 class="sfd-title">{{ title() }}</h2>
    <span class="h-1 w-20 rounded-full bg-(--sfd-accent)" aria-hidden="true"></span>
  `,
})
export class SectionHeading {
  readonly section = input.required<SfdSectionId>();
  readonly title = input.required<string>();
  protected readonly icon = computed(
    () => SFD_SECTIONS.find(({ id }) => id === this.section())!.icon,
  );
}
