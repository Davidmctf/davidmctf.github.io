import {
  afterNextRender,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SFD_SECTIONS } from './sfd-sections';
import { injectSfdTexts } from './sfd-texts';

/** Bar that stays below the navbar and marks the section being read. */
@Component({
  selector: 'app-section-index',
  imports: [RouterLink],
  host: {
    class:
      'sticky top-[70px] z-30 block border-b border-(--sfd-border) bg-(--sfd-from)/90 backdrop-blur-md',
  },
  template: `
    @let t = texts().index;
    <nav [attr.aria-label]="t.label">
      <ul class="mx-auto flex w-fit max-w-full gap-1 overflow-x-auto px-3 py-2 text-sm">
        @for (section of sections; track section.id) {
          <li>
            <a
              routerLink="/sfd-project"
              [fragment]="section.id"
              [attr.aria-current]="active() === section.id ? 'location' : null"
              class="flex items-center gap-1.5 rounded-full px-3 py-1.5 whitespace-nowrap transition-colors hover:bg-(--sfd-tint) aria-[current]:bg-(--sfd-accent) aria-[current]:font-semibold aria-[current]:text-(--sfd-from)"
            >
              <span class="material-symbols-outlined text-lg!" aria-hidden="true">{{
                section.icon
              }}</span>
              {{ t.items[$index] }}
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
})
export class SectionIndex {
  protected readonly texts = injectSfdTexts();
  protected readonly sections = SFD_SECTIONS;
  protected readonly active = signal<string | null>(null);

  constructor() {
    const document = inject(DOCUMENT);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const list = host.querySelector('ul')!;
      // A thin strip in the upper part of the screen: at most one section is crossing it
      const observer = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) {
            if (isIntersecting) {
              this.active.set(target.id);
              const link = list.children[SFD_SECTIONS.findIndex(({ id }) => id === target.id)];
              const offset = link.getBoundingClientRect().left - list.getBoundingClientRect().left;
              list.scrollTo({ left: list.scrollLeft + offset - list.clientWidth / 3 });
            } else if (this.active() === target.id) {
              this.active.set(null);
            }
          }
        },
        { rootMargin: '-30% 0px -69% 0px' },
      );
      for (const { id } of SFD_SECTIONS) observer.observe(document.getElementById(id)!);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
