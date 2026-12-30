import { Component, computed, input } from '@angular/core';

/** Decorative icon on a colored tile: a Font Awesome brand (`fa-github`) or a Material Symbol. */
@Component({
  selector: 'app-icon-tile',
  host: {
    'aria-hidden': 'true',
    class:
      'inline-grid size-10 shrink-0 place-items-center rounded-xl border border-(--sfd-border) bg-(--sfd-tint) text-(--sfd-accent)',
  },
  template: `
    @if (isBrand()) {
      <i [class]="'fa-brands text-xl ' + icon()"></i>
    } @else {
      <span class="material-symbols-outlined">{{ icon() }}</span>
    }
  `,
})
export class IconTile {
  readonly icon = input.required<string>();
  protected readonly isBrand = computed(() => this.icon().startsWith('fa-'));
}
