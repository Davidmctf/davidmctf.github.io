import { Component } from '@angular/core';
import { FeatureList } from '../feature-list';
import { IconTile } from '../icon-tile';
import { SectionHeading } from '../section-heading';
import { injectSfdTexts } from '../sfd-texts';

const COMPATIBILITY = [
  { name: 'Claude Code', platform: 'claude' },
  { name: 'GitHub Copilot', platform: 'copilot' },
  { name: 'Cursor', platform: 'cursor' },
  { name: 'Terminal CLI', platform: 'cli' },
  { name: 'OpenCode', platform: 'opencode' },
] as const;

/** In the order of `technicalDocs.components` in the translation files. */
const TECHNOLOGIES = [
  ['Regex', 'AST', 'Validation Engine'],
  ['State Machine', 'Dependency Graph', 'Parallel Execution'],
  ['SQLite3', 'ORM', 'Migration System'],
  ['Process Management', 'Security Sandbox', 'Output Parsing'],
] as const;

/** In the order of `technicalDocs.components` in the translation files. */
const COMPONENT_ICONS = ['data_object', 'hub', 'database', 'terminal'];

@Component({
  selector: 'app-technical-docs',
  imports: [FeatureList, IconTile, SectionHeading],
  host: { id: 'technical-docs', class: 'sfd-section' },
  template: `
    @let t = texts().technicalDocs;
    <div class="mx-auto max-w-5xl">
      <app-section-heading section="technical-docs" [title]="t.title" />

      <div class="sfd-panel mb-12">
        <h3 class="text-2xl mb-6">{{ t.specificationTitle }}</h3>
        <div class="grid items-start gap-4 md:grid-cols-4 md:gap-8">
          <div class="rounded-[10px] bg-[var(--sfd-tint)] p-4 text-center">
            <h4 class="mb-2 flex items-center justify-center gap-2 font-semibold">
              <i class="pi pi-tag text-(--sfd-accent)" aria-hidden="true"></i>{{ t.versionLabel }}
            </h4>
            <p class="text-(--sfd-info)">{{ t.version }}</p>
          </div>
          <div class="rounded-[10px] bg-[var(--sfd-tint)] p-4 text-center">
            <h4 class="mb-2 flex items-center justify-center gap-2 font-semibold">
              <i class="pi pi-calendar text-(--sfd-accent)" aria-hidden="true"></i
              >{{ t.releaseDateLabel }}
            </h4>
            <p class="text-(--sfd-info)">{{ t.releaseDate }}</p>
          </div>
          <div class="rounded-[10px] bg-[var(--sfd-tint)] p-4 text-center md:col-span-2">
            <h4 class="mb-2 flex items-center justify-center gap-2 font-semibold">
              <i class="pi pi-desktop text-(--sfd-accent)" aria-hidden="true"></i
              >{{ t.compatibilityLabel }}
            </h4>
            <ul class="flex flex-wrap justify-center gap-1">
              @for (item of compatibility; track item.platform) {
                <li [class]="'sfd-badge uppercase sfd-' + item.platform">{{ item.name }}</li>
              }
            </ul>
          </div>
        </div>
        <h4 class="text-lg font-semibold mt-8 mb-4">{{ t.featuresTitle }}</h4>
        <app-feature-list />
      </div>

      <h3 class="text-2xl mb-6 text-center">{{ t.architectureTitle }}</h3>
      <div class="mb-6 grid gap-x-8 gap-y-6 lg:grid-cols-2">
        @for (component of t.components; track $index) {
          <article class="sfd-card sfd-lift">
            <h4 class="mb-4 flex items-center gap-3 text-lg font-semibold">
              <app-icon-tile [icon]="icons[$index]" />{{ component.name }}
            </h4>
            <p class="mb-4">{{ component.description }}</p>
            <strong>{{ t.technologiesLabel }}</strong>
            <ul class="mt-2 flex flex-wrap gap-1">
              @for (technology of technologies[$index]; track technology) {
                <li class="sfd-badge uppercase">{{ technology }}</li>
              }
            </ul>
          </article>
        }
      </div>

      <div class="sfd-panel">
        <h3 class="text-xl mb-6">{{ t.dataFlowTitle }}</h3>
        <ol class="grid gap-x-10 gap-y-6 md:grid-cols-3">
          @for (step of t.dataFlow; track $index) {
            <li class="sfd-step">
              <span
                class="mx-auto mb-2.5 grid size-8 place-items-center rounded-full bg-(--sfd-accent) font-bold text-(--sfd-from)"
                aria-hidden="true"
                >{{ $index + 1 }}</span
              >
              {{ step }}
              @if (!$last) {
                <i
                  class="pi pi-arrow-down absolute -bottom-5 left-1/2 -translate-x-1/2 text-(--sfd-accent) md:top-1/2 md:-right-7.5 md:bottom-auto md:left-auto md:translate-x-0 md:-translate-y-1/2 md:-rotate-90"
                  [class.md:hidden!]="$index % 3 === 2"
                  aria-hidden="true"
                ></i>
              }
            </li>
          }
        </ol>
      </div>
    </div>
  `,
})
export class TechnicalDocs {
  protected readonly texts = injectSfdTexts();
  protected readonly compatibility = COMPATIBILITY;
  protected readonly technologies = TECHNOLOGIES;
  protected readonly icons = COMPONENT_ICONS;
}
