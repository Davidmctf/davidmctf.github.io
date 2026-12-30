import { Component } from '@angular/core';
import { IconTile } from '../icon-tile';
import { SectionHeading } from '../section-heading';
import { PATTERN_EXAMPLES } from '../sfd-samples';
import { injectSfdTexts } from '../sfd-texts';
import { Terminal } from '../terminal';

/** In the order of `dictionary.elements` in the translation files. */
const ELEMENTS = [
  {
    syntax: '@Agent{id:"agent-id",model:sonnet,color:blue}',
    required: true,
    example: '@Agent{id:"code-analyzer",model:sonnet,color:purple}',
    symbols: ['@', 'id:', 'model:', 'color:'],
  },
  {
    syntax: 'Task@id[Label] → [next] **action**: ACTION_NAME',
    required: false,
    example: 'Task@analyze[Analyze Code] → Task@report **action**: ANALYZE_CODE',
    symbols: ['Task@', '→', '**action**:', '[', ']'],
  },
  {
    syntax: 'Step@N[Label] → Step@M **checkpoint**: ✓',
    required: false,
    example: 'Step@1[Initialize] → Step@2 **checkpoint**: ✓',
    symbols: ['Step@', '→', '**checkpoint**:', '✓'],
  },
  {
    syntax: '## Table[N]{col1,col2}: val1,val2',
    required: false,
    example: '## ComplexityThresholds[3]{metric,good,high}: cyclomatic,≤10,>20',
    symbols: ['##', '[N]', '{', '}', ':'],
  },
] as const;

/** In the order of `dictionary.symbols` in the translation files. */
const SYMBOLS = [
  '@Agent{}',
  'Task@id[Label]',
  'Step@N[Label]',
  '→',
  '⚡',
  '?',
  '↻',
  '⸙',
  '💾',
  '**prop**: value',
  '[array]',
  '{object}',
  '## Table[N]{cols}:',
  'file_path:line_number',
] as const;

/** In the order of `dictionary.patterns` in the translation files. */
const PATTERN_ICONS = ['hub', 'linear_scale', 'target'];

@Component({
  selector: 'app-dictionary',
  imports: [IconTile, SectionHeading, Terminal],
  host: { id: 'dictionary', class: 'sfd-section' },
  template: `
    @let t = texts().dictionary;
    <div class="mx-auto max-w-5xl">
      <app-section-heading section="dictionary" [title]="t.title" />

      <div class="grid gap-x-8 gap-y-6 lg:grid-cols-2">
        @for (element of t.elements; track $index) {
          @let code = elements[$index];
          <article class="sfd-card sfd-lift min-w-0">
            <h3 class="text-lg font-semibold mb-4">{{ element.name }}</h3>
            <p class="text-(--sfd-muted) mb-2">{{ element.category }}</p>
            <p class="mb-4">{{ element.description }}</p>
            <app-terminal class="mb-4" [code]="code.syntax" [small]="true" />
            <p class="mb-3 flex items-center gap-2 text-(--sfd-info)">
              <strong>{{ t.required }}</strong>
              <i
                [class]="'pi ' + (code.required ? 'pi-check-circle' : 'pi-minus-circle')"
                aria-hidden="true"
              ></i>
              {{ code.required ? t.yes : t.no }}
            </p>
            <details class="mb-4" open>
              <summary>{{ t.viewExample }}</summary>
              <app-terminal class="mt-2" [code]="code.example" [small]="true" />
            </details>
            <strong>{{ t.symbolsLabel }}</strong>
            <ul class="mt-2 flex flex-wrap gap-1">
              @for (symbol of code.symbols; track $index) {
                <li class="sfd-badge font-mono">{{ symbol }}</li>
              }
            </ul>
          </article>
        }
      </div>

      <h3 class="text-2xl mt-16 mb-6 text-center">{{ t.symbolsTitle }}</h3>
      <dl class="grid gap-x-8 gap-y-4 md:grid-cols-2">
        @for (symbol of t.symbols; track $index) {
          <div class="sfd-symbol sfd-lift">
            <dt class="mb-2 font-mono text-2xl break-words">{{ symbols[$index] }}</dt>
            <dd class="text-xs">{{ symbol.meaning }}</dd>
            <dd class="text-(--sfd-muted) mt-1 text-xs">{{ symbol.usage }}</dd>
          </div>
        }
      </dl>

      <h3 class="text-2xl mt-16 mb-6 text-center">{{ t.patternsTitle }}</h3>
      <div class="grid gap-6 lg:grid-cols-3">
        @for (pattern of t.patterns; track $index) {
          <article class="sfd-card sfd-lift flex min-w-0 flex-col">
            <h4 class="mb-3 flex items-center gap-3 text-lg font-semibold">
              <app-icon-tile [icon]="patternIcons[$index]" />{{ pattern.name }}
            </h4>
            <p class="mb-4 grow">{{ pattern.description }}</p>
            <app-terminal [code]="patternExamples[$index]" [small]="true" />
          </article>
        }
      </div>
    </div>
  `,
})
export class Dictionary {
  protected readonly texts = injectSfdTexts();
  protected readonly elements = ELEMENTS;
  protected readonly symbols = SYMBOLS;
  protected readonly patternIcons = PATTERN_ICONS;
  protected readonly patternExamples = PATTERN_EXAMPLES;
}
