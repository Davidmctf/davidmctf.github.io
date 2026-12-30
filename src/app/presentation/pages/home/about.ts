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
        <img
          ngSrc="images/david-munoz-cruz.webp"
          width="480"
          height="1039"
          alt="David Muñoz Cruz"
          class="mx-auto aspect-square w-56 rounded-[2rem] object-cover object-[50%_18%] shadow-xl ring-4 ring-primary-500/40 lg:sticky lg:top-28 lg:w-72"
        />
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
