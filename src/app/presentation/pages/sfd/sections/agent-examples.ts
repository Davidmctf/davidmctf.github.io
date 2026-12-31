import { Component } from '@angular/core';
import { CodeActions } from '../code-actions';
import { IconTile } from '../icon-tile';
import { SectionHeading } from '../section-heading';
import { AGENT_EXAMPLES } from '../sfd-samples';
import { injectSfdTexts } from '../sfd-texts';
import { Terminal } from '../terminal';

/** In the order of `agents.items` in the translation files. */
const AGENT_ICONS = [
  'troubleshoot',
  'hub',
  'architecture',
  'verified_user',
  'database',
  'account_tree',
];

@Component({
  selector: 'app-agent-examples',
  imports: [CodeActions, IconTile, SectionHeading, Terminal],
  host: { id: 'agents-examples', class: 'sfd-section' },
  template: `
    @let t = texts().agents;
    <div class="mx-auto max-w-5xl">
      <app-section-heading section="agents-examples" [title]="t.title" />
      <div class="space-y-6">
        @for (agent of t.items; track $index) {
          @let example = examples[$index];
          <article class="sfd-panel sfd-lift">
            <h3 class="mb-4 flex items-center gap-3 text-xl">
              <app-icon-tile [icon]="icons[$index]" />{{ agent.title }}
            </h3>
            <p class="mb-6">{{ agent.description }}</p>
            <details class="mb-4">
              <summary>{{ t.viewImplementation }}</summary>
              <app-terminal class="mt-4" [name]="example.filename" [code]="example.code" />
            </details>
            <app-code-actions [filename]="example.filename" [code]="example.code" />
          </article>
        }
      </div>
    </div>
  `,
})
export class AgentExamples {
  protected readonly texts = injectSfdTexts();
  protected readonly icons = AGENT_ICONS;
  protected readonly examples = AGENT_EXAMPLES;
}
