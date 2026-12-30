import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { MovingSquares } from '@shared/components/moving-squares';

@Component({
  selector: 'app-sfd',
  imports: [MovingSquares, TranslocoPipe],
  template: `
    <section
      class="relative isolate flex min-h-[70vh] items-center justify-center px-6 text-center"
    >
      <app-moving-squares variant="soft" />
      <h1 class="text-4xl font-bold md:text-6xl">{{ 'nav.sfd' | transloco }}</h1>
    </section>
  `,
})
export class Sfd {}
