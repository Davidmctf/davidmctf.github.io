import { Component } from '@angular/core';
import { CodeActions } from '../code-actions';
import { IconTile } from '../icon-tile';
import { Reason } from '../reason';
import { SectionHeading } from '../section-heading';
import { UNIVERSAL_RULES, UNIVERSAL_RULES_FULL } from '../sfd-samples';
import { injectSfdTexts } from '../sfd-texts';
import { Terminal } from '../terminal';

/** In the order of `rules.sections` in the translation files. */
const RULE_ICONS = [
  'play_circle',
  'link',
  'database',
  'description',
  'checklist',
  'low_priority',
  'lock',
];

@Component({
  selector: 'app-universal-rules',
  imports: [CodeActions, IconTile, Reason, SectionHeading, Terminal],
  host: { id: 'universal-agent-rules', class: 'sfd-section' },
  template: `
    @let t = texts().rules;
    <div class="mx-auto max-w-5xl">
      <app-section-heading section="universal-agent-rules" [title]="t.title" />
      <p class="mb-6 text-center">{{ t.intro }}</p>

      <div class="space-y-6">
        @for (section of t.sections; track $index) {
          <article class="sfd-panel grid items-center gap-6 lg:grid-cols-2">
            <div>
              <h3 class="mb-4 flex items-center gap-3 text-xl">
                <app-icon-tile [icon]="icons[$index]" />{{ section.title }}
              </h3>
              <p class="mb-4">{{ section.description }}</p>
              <app-reason [text]="section.reason" />
            </div>
            <app-terminal [code]="rules[$index]" [small]="true" />
          </article>
        }
        <div class="pt-6">
          <h3 class="mb-4 text-xl">{{ t.fullTitle }}</h3>
          <p class="mb-4">{{ t.fullDescription }}</p>
          <app-terminal name="universal-agent-rules.md" [code]="fullRules" [small]="true" />
        </div>
        <app-code-actions
          class="justify-center pt-2"
          filename="universal-agent-rules.md"
          [code]="fullRules"
          [downloadLabel]="t.download"
          [copyLabel]="t.copy"
        />
      </div>
    </div>
  `,
})
export class UniversalRules {
  protected readonly texts = injectSfdTexts();
  protected readonly icons = RULE_ICONS;
  protected readonly rules = UNIVERSAL_RULES;
  protected readonly fullRules = UNIVERSAL_RULES_FULL;
}
