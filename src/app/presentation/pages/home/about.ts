import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { MovingSquares } from '@shared/components/moving-squares';

@Component({
  selector: 'app-about',
  imports: [MovingSquares, NgOptimizedImage, TranslocoPipe],
  template: `
    <section id="aboutme" class="relative isolate px-6 py-20">
      <app-moving-squares variant="about" />
      <div class="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <div
          class="relative mx-auto aspect-square w-56 overflow-hidden rounded-[2rem] shadow-xl ring-4 ring-primary-500/40 lg:sticky lg:top-28 lg:w-72"
        >
          <img
            ngSrc="images/david-munoz-cruz.webp"
            fill
            alt="David Muñoz Cruz"
            class="object-cover object-[50%_18%]"
          />
        </div>
        <div>
          <h2 class="mb-6 text-3xl font-bold md:text-4xl">{{ 'about.title' | transloco }}</h2>
          <div class="space-y-4 text-lg leading-relaxed">
            @for (paragraph of paragraphs; track paragraph) {
              <p>{{ 'about.' + paragraph | transloco }}</p>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly paragraphs = [
    'start',
    'licorera',
    'mobiik',
    'rocket',
    'blife',
    'midoc',
    'skytex',
    'focus',
  ];
}
