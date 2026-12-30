import { Component, input } from '@angular/core';

/** Highlighted explanation of why something exists. */
@Component({
  selector: 'app-reason',
  host: {
    class: 'flex gap-3 rounded-r-xl border-l-4 border-(--sfd-accent) bg-(--sfd-tint) px-4 py-3',
  },
  template: `
    <span class="material-symbols-outlined text-(--sfd-accent)" aria-hidden="true">lightbulb</span>
    <p [innerHTML]="text()"></p>
  `,
})
export class Reason {
  readonly text = input.required<string>();
}
