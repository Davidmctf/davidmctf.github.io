import { Component, computed } from '@angular/core';
import { IconTile } from '../icon-tile';
import { PercentBar, PercentChart } from '../percent-chart';
import { formatRange, PLATFORMS } from '../platforms';
import { SectionHeading } from '../section-heading';
import { injectSfdTexts } from '../sfd-texts';

/** Each list in the order of the one with the same name in `analysis`, in the translation files. */
const ICONS = {
  findings: ['trending_down', 'history', 'groups', 'swap_horiz'],
  achievements: ['fa-github', 'fa-claude', 'arrow_selector_tool', 'terminal', 'database', 'link'],
  technical: ['savings', 'history', 'speed', 'memory'],
  implementation: ['devices', 'schedule', 'build', 'healing'],
};

@Component({
  selector: 'app-analysis',
  imports: [IconTile, PercentChart, SectionHeading],
  host: { id: 'analysis', class: 'sfd-section' },
  template: `
    @let t = texts().analysis;
    <div class="mx-auto max-w-5xl">
      <app-section-heading section="analysis" [title]="t.title" />

      <div class="sfd-panel">
        <h3 class="mb-6 text-center text-2xl">{{ t.summaryTitle }}</h3>
        <ul class="grid gap-4 md:grid-cols-2">
          @for (finding of t.findings; track $index) {
            <li class="sfd-card sfd-lift flex items-center gap-4 text-base">
              <app-icon-tile [icon]="icons.findings[$index]" />
              <span [innerHTML]="finding"></span>
            </li>
          }
        </ul>
        <ul class="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2">
          @for (achievement of t.achievements; track $index) {
            <li class="flex items-center gap-4">
              <app-icon-tile [icon]="icons.achievements[$index]" />
              <span [innerHTML]="achievement"></span>
            </li>
          }
        </ul>
      </div>

      <h3 class="mt-16 mb-6 text-center text-2xl">{{ t.metricsTitle }}</h3>
      <div class="grid gap-6 lg:grid-cols-2">
        @for (group of metrics(); track $index) {
          <div class="sfd-panel">
            <h4 class="mb-5 flex items-center gap-2 text-lg font-semibold">
              <i [class]="'text-lg! text-(--sfd-accent) pi ' + group.icon" aria-hidden="true"></i
              >{{ group.title }}
            </h4>
            <ul class="space-y-4">
              @for (item of group.items; track $index) {
                <li class="flex gap-4">
                  <app-icon-tile [icon]="group.icons[$index]" />
                  <span [innerHTML]="item"></span>
                </li>
              }
            </ul>
          </div>
        }
      </div>

      <h3 class="mt-16 mb-6 text-center text-2xl">{{ t.platformsTitle }}</h3>
      <div class="mb-6 grid gap-6 lg:grid-cols-2">
        @for (chart of charts(); track $index) {
          <figure class="sfd-panel min-w-0">
            <figcaption class="mb-4 text-lg font-semibold">
              {{ chart.title }}
              @if (chart.note) {
                <span class="block text-xs font-normal text-(--sfd-muted)">{{ chart.note }}</span>
              }
            </figcaption>
            <div class="relative h-60">
              @defer (on viewport) {
                <app-percent-chart [bars]="chart.bars" [label]="chart.label" />
              } @placeholder {
                <div class="h-full"></div>
              }
            </div>
          </figure>
        }
      </div>
      <p class="mb-6 text-center text-sm text-(--sfd-muted)">{{ t.figuresNote }}</p>

      <div class="grid gap-6 lg:grid-cols-2">
        @for (platform of t.platforms; track $index) {
          @let data = platforms[$index];
          <article class="sfd-card sfd-lift flex flex-col lg:last:col-span-2">
            <h4 class="mb-4 flex items-center gap-3 text-lg font-semibold">
              <app-icon-tile [icon]="data.icon" [class]="'border-0! sfd-' + data.id" />
              {{ platform.name }}
            </h4>
            <dl class="mb-5 grow space-y-3">
              <div>
                <dt class="font-bold text-(--sfd-info)">{{ t.formatLabel }}</dt>
                <dd>{{ platform.format }}</dd>
              </div>
              <div>
                <dt class="font-bold text-(--sfd-info)">{{ t.integrationLabel }}</dt>
                <dd>{{ platform.integration }}</dd>
              </div>
              <div>
                <dt class="font-bold text-(--sfd-info)">{{ t.toolsLabel }}</dt>
                <dd>{{ platform.tools }}</dd>
              </div>
              <div>
                <dt class="font-bold text-(--sfd-info)">{{ t.architectureLabel }}</dt>
                <dd>{{ platform.architecture }}</dd>
              </div>
            </dl>
            <dl class="grid grid-cols-2 gap-4 text-center">
              <div [class]="'flex flex-col-reverse rounded-xl p-2.5 sfd-' + data.id">
                <dt class="text-xs">{{ t.tokenReduction }}</dt>
                <dd class="text-xl font-bold">{{ formatRange(data.tokenReduction) }}</dd>
              </div>
              <div [class]="'flex flex-col-reverse rounded-xl p-2.5 sfd-soft sfd-' + data.id">
                <dt class="text-xs">{{ t.contextContinuity }}</dt>
                <dd class="text-xl font-bold">{{ data.contextContinuity }}%</dd>
              </div>
            </dl>
          </article>
        }
      </div>
    </div>
  `,
})
export class Analysis {
  protected readonly texts = injectSfdTexts();
  protected readonly icons = ICONS;
  protected readonly platforms = PLATFORMS;
  protected readonly formatRange = formatRange;

  protected readonly metrics = computed(() => {
    const t = this.texts().analysis;
    return [
      { title: t.technicalLabel, icon: 'pi-wrench', items: t.technical, icons: ICONS.technical },
      {
        title: t.implementationLabel,
        icon: 'pi-cog',
        items: t.implementation,
        icons: ICONS.implementation,
      },
    ];
  });

  protected readonly charts = computed(() => {
    const t = this.texts().analysis;
    const bars = (range: (index: number) => PercentBar['range']): PercentBar[] =>
      t.platforms.map(({ name }, index) => ({ label: name, range: range(index) }));
    return [
      {
        title: t.tokenReduction,
        label: t.tokenReductionChart,
        note: t.rangeNote,
        bars: bars((index) => PLATFORMS[index].tokenReduction),
      },
      {
        title: t.contextContinuity,
        label: t.contextContinuityChart,
        note: '',
        bars: bars((index) => {
          const { contextContinuity } = PLATFORMS[index];
          return [contextContinuity, contextContinuity];
        }),
      },
    ];
  });
}
