import { Component } from '@angular/core';
import { IconTile } from '../icon-tile';
import { SectionHeading } from '../section-heading';
import { INTRO_EXAMPLE } from '../sfd-samples';
import { injectSfdTexts } from '../sfd-texts';
import { Terminal } from '../terminal';

/** In the order of `introExample.benefits` in the translation files. */
const BENEFIT_ICONS = ['bolt', 'account_tree', 'database', 'savings'];

@Component({
  selector: 'app-intro-example',
  imports: [IconTile, SectionHeading, Terminal],
  host: { id: 'intro-example', class: 'sfd-section' },
  template: `
    @let t = texts().introExample;
    <div class="mx-auto max-w-5xl">
      <app-section-heading class="mb-6!" section="intro-example" [title]="t.title" />
      <p class="mb-12 text-center text-base">{{ t.description }}</p>

      <div class="grid gap-10 lg:grid-cols-[3fr_2fr]">
        <div class="min-w-0">
          <h3 class="mb-6 text-2xl">{{ t.exampleTitle }}</h3>
          <app-terminal name="code-reviewer.md" [code]="code" />
        </div>
        <div>
          <h3 class="mb-6 text-2xl">{{ t.benefitsTitle }}</h3>
          <ul class="space-y-4 lg:sticky lg:top-40">
            @for (benefit of t.benefits; track $index) {
              <li class="sfd-card sfd-lift flex gap-4">
                <app-icon-tile [icon]="icons[$index]" />
                <span [innerHTML]="benefit"></span>
              </li>
            }
          </ul>
        </div>
      </div>
    </div>
  `,
})
export class IntroExample {
  protected readonly texts = injectSfdTexts();
  protected readonly code = INTRO_EXAMPLE;
  protected readonly icons = BENEFIT_ICONS;
}
