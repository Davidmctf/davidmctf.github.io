import { Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SKILL_LEVELS, SkillLevel } from '@core/models/profile.model';
import { ProfileRepository } from '@core/repositories/profile.repository';
import { SkillsChart } from './skills-chart';

const ICONS: Record<string, string> = {
  backend: 'dns',
  frontend: 'web',
  databases: 'database',
  cloud: 'cloud',
  ai: 'smart_toy',
  ecommerce: 'shopping_cart',
  mobile: 'smartphone',
};

@Component({
  selector: 'app-skills',
  imports: [SkillsChart, TranslocoPipe],
  template: `
    <section id="skills" class="bg-surface-100 px-6 py-20 dark:bg-surface-900">
      <div class="mx-auto max-w-6xl">
        <h2 class="mb-10 text-3xl font-bold md:text-4xl">{{ 'skills.title' | transloco }}</h2>
        <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          @for (category of categories; track category.id) {
            <article
              class="rounded-3xl border border-surface-200 bg-surface-0 p-6 shadow-sm dark:border-surface-700 dark:bg-surface-950"
            >
              <h3 class="mb-4 flex items-center gap-3 text-xl font-semibold">
                <span
                  class="material-symbols-outlined rounded-2xl bg-primary-100 p-2 text-primary-800 dark:bg-primary-900 dark:text-primary-200"
                  aria-hidden="true"
                  >{{ icons[category.id] }}</span
                >
                {{ 'skills.categories.' + category.id | transloco }}
              </h3>
              <ul class="space-y-3">
                @for (skill of category.skills; track skill.name) {
                  <li class="flex items-center justify-between gap-3">
                    <span class="font-medium">{{ skill.name }}</span>
                    <span
                      class="flex shrink-0 items-center gap-2 text-sm text-surface-600 dark:text-surface-300"
                    >
                      {{ 'skills.levels.' + skill.level | transloco }}
                      <span class="flex gap-1" aria-hidden="true">
                        @for (step of levels; track step) {
                          <span
                            class="size-2 rounded-full"
                            [class]="
                              reached(skill.level, step)
                                ? 'bg-primary-600 dark:bg-primary-400'
                                : 'bg-surface-300 dark:bg-surface-700'
                            "
                          ></span>
                        }
                      </span>
                    </span>
                  </li>
                }
              </ul>
            </article>
          }
          <div
            class="rounded-3xl lg:col-span-2 border border-surface-200 bg-surface-0 p-6 shadow-sm dark:border-surface-700 dark:bg-surface-950"
          >
            <h3 class="mb-4 text-xl font-semibold">{{ 'skills.chartTitle' | transloco }}</h3>
            <div class="h-80">
              @defer (on viewport) {
                <app-skills-chart [categories]="categories" />
              } @placeholder {
                <div class="h-80"></div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly categories = inject(ProfileRepository).getSkillCategories();
  protected readonly icons = ICONS;
  protected readonly levels = SKILL_LEVELS;

  protected reached(level: SkillLevel, step: SkillLevel): boolean {
    return SKILL_LEVELS.indexOf(step) <= SKILL_LEVELS.indexOf(level);
  }
}
