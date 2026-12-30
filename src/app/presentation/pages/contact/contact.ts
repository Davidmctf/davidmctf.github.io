import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { MovingSquares } from '@shared/components/moving-squares';
import { ContactChannels } from './contact-channels';
import { ContactForm } from './contact-form';

@Component({
  selector: 'app-contact',
  imports: [ContactChannels, ContactForm, MovingSquares, TranslocoPipe],
  template: `
    <section class="relative isolate overflow-hidden px-4 py-16 md:px-6 md:py-20">
      <app-moving-squares variant="soft" />
      <header class="mx-auto mb-12 max-w-2xl text-center">
        <h1 class="mb-4 text-4xl font-bold md:text-6xl">{{ 'contact.title' | transloco }}</h1>
        <p class="text-lg text-surface-700 dark:text-surface-300">
          {{ 'contact.subtitle' | transloco }}
        </p>
      </header>
      <div class="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[3fr_2fr] lg:items-start">
        <app-contact-form />
        <app-contact-channels />
      </div>
    </section>
  `,
})
export class Contact {}
