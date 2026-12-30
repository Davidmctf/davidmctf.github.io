import { Component } from '@angular/core';
import { IconTile } from '../icon-tile';
import { SectionHeading } from '../section-heading';
import { injectSfdTexts } from '../sfd-texts';

/** In the order of `introduction.advantages` in the translation files. */
const ADVANTAGE_ICONS = [
  'savings',
  'verified',
  'visibility',
  'extension',
  'account_tree',
  'hub',
  'terminal',
  'database',
  'groups',
];

@Component({
  selector: 'app-introduction',
  imports: [IconTile, SectionHeading],
  host: { id: 'introduction', class: 'sfd-section' },
  template: `
    @let t = texts().introduction;
    <div class="mx-auto max-w-5xl">
      <app-section-heading section="introduction" [title]="t.title" />

      <div class="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 class="mb-6 text-2xl">{{ t.definitionTitle }}</h3>
          @for (paragraph of t.definition; track $index) {
            <p class="mb-5" [innerHTML]="paragraph"></p>
          }
          <p class="sfd-highlight">
            <strong>{{ t.purpose }}</strong>
          </p>
        </div>

        <div>
          <h3 class="mb-6 text-2xl">{{ t.justificationTitle }}</h3>
          <!-- Problem and solution number N answer each other -->
          <table class="w-full table-fixed border-separate border-spacing-y-3 text-left">
            <thead>
              <tr>
                <th scope="col" class="px-3 text-(--sfd-danger)">
                  <span class="flex items-center gap-2">
                    <i class="pi pi-times-circle" aria-hidden="true"></i>{{ t.problemsTitle }}
                  </span>
                </th>
                <th scope="col" class="px-3 text-(--sfd-success)">
                  <span class="flex items-center gap-2">
                    <i class="pi pi-check-circle" aria-hidden="true"></i>{{ t.solutionsTitle }}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              @for (problem of t.problems; track $index) {
                <tr>
                  <td
                    class="rounded-l-xl border border-r-0 border-(--sfd-border) bg-(--sfd-card) py-3 pr-5 pl-3"
                  >
                    {{ problem }}
                  </td>
                  <td
                    class="relative rounded-r-xl border border-l-2 border-(--sfd-border) border-l-(--sfd-success) bg-(--sfd-card) py-3 pr-3 pl-6"
                  >
                    <span
                      class="absolute top-1/2 -left-3 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-(--sfd-success) text-(--sfd-from)"
                      aria-hidden="true"
                      ><i class="pi pi-arrow-right text-xs!"></i
                    ></span>
                    {{ t.solutions[$index] }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

      <h3 class="mt-16 mb-6 text-center text-2xl">{{ t.advantagesTitle }}</h3>
      <ul class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        @for (advantage of t.advantages; track $index) {
          <li class="sfd-card sfd-lift flex items-center gap-4">
            <app-icon-tile [icon]="icons[$index]" />{{ advantage }}
          </li>
        }
      </ul>
    </div>
  `,
})
export class Introduction {
  protected readonly texts = injectSfdTexts();
  protected readonly icons = ADVANTAGE_ICONS;
}
