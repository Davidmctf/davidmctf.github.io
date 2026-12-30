import { Component } from '@angular/core';
import { CodeActions } from '../code-actions';
import { IconTile } from '../icon-tile';
import { Reason } from '../reason';
import { SectionHeading } from '../section-heading';
import { CONFIG_FILES, DIRECTORY_STRUCTURE } from '../sfd-samples';
import { injectSfdTexts } from '../sfd-texts';
import { Terminal } from '../terminal';

/** In the order of `config.files` in the translation files. */
const FILE_ICONS = ['gavel', 'description', 'smart_toy', 'database', 'tune'];

@Component({
  selector: 'app-agent-config',
  imports: [CodeActions, IconTile, Reason, SectionHeading, Terminal],
  host: { id: 'agent-config', class: 'sfd-section' },
  template: `
    @let t = texts().config;
    <div class="mx-auto max-w-5xl">
      <app-section-heading section="agent-config" [title]="t.title" />
      <p class="mb-6 text-center">{{ t.intro }}</p>

      <div class="space-y-6">
        <div class="sfd-panel">
          <h3 class="mb-4 flex items-center gap-3 text-xl">
            <app-icon-tile icon="folder_open" />{{ t.directory.title }}
          </h3>
          <p class="mb-4">{{ t.directory.description }}</p>
          <app-terminal class="mb-4" [code]="directory" [small]="true" />
          <app-code-actions filename="directory-structure.txt" [code]="directory" />
        </div>
        @for (file of t.files; track $index) {
          @let source = files[$index];
          <div class="sfd-panel">
            <h3 class="mb-4 flex items-center gap-3 text-xl">
              <app-icon-tile [icon]="icons[$index]" />{{ file.title }}
            </h3>
            <p class="mb-4">{{ file.description }}</p>
            <app-reason class="mb-4" [text]="file.reason" />
            <details class="mb-4" [open]="source.open">
              <summary>{{ t.viewCode }}</summary>
              <app-terminal class="mt-2" [name]="source.filename" [code]="source.code" />
            </details>
            <app-code-actions [filename]="source.filename" [code]="source.code" />
          </div>
        }
      </div>
    </div>
  `,
})
export class AgentConfig {
  protected readonly texts = injectSfdTexts();
  protected readonly icons = FILE_ICONS;
  protected readonly directory = DIRECTORY_STRUCTURE;
  protected readonly files = CONFIG_FILES;
}
