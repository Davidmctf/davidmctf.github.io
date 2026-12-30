import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-education',
  imports: [TranslocoPipe],
  template: `
    <section class="bg-surface-100 px-6 py-20 dark:bg-surface-900">
      <div class="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <article
          class="rounded-3xl border border-surface-200 bg-surface-0 p-8 dark:border-surface-700 dark:bg-surface-950"
        >
          <h2 class="mb-4 flex items-center gap-3 text-2xl font-bold">
            <span
              class="material-symbols-outlined text-3xl! text-primary-700 dark:text-primary-300"
              aria-hidden="true"
              >school</span
            >
            {{ 'education.title' | transloco }}
          </h2>
          <p class="text-lg font-semibold">{{ 'education.degree' | transloco }}</p>
          <p>Universidad Politécnica de Tlaxcala</p>
          <p class="text-surface-600 dark:text-surface-300">2018 - 2022</p>
        </article>
        <article
          class="rounded-3xl border border-surface-200 bg-surface-0 p-8 dark:border-surface-700 dark:bg-surface-950"
        >
          <h2 class="mb-4 flex items-center gap-3 text-2xl font-bold">
            <span
              class="material-symbols-outlined text-3xl! text-primary-700 dark:text-primary-300"
              aria-hidden="true"
              >translate</span
            >
            {{ 'education.languages' | transloco }}
          </h2>
          <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-lg">
            <dt class="font-semibold">{{ 'education.spanish' | transloco }}</dt>
            <dd>{{ 'education.native' | transloco }}</dd>
            <dt class="font-semibold">{{ 'education.english' | transloco }}</dt>
            <dd>{{ 'skills.levels.basic' | transloco }}</dd>
          </dl>
        </article>
      </div>
    </section>
  `,
})
export class Education {}
