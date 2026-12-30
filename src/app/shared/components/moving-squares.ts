import { Component, computed, input } from '@angular/core';

export type SquaresVariant = 'hero' | 'about' | 'experience' | 'soft';

const VARIANTS: Record<SquaresVariant, readonly string[]> = {
  hero: ['s1', 's2', 's3', 's4', 's5', 's6', 'mobiik', 'rocket', 'blife', 'midoc', 'skytex'],
  about: ['s5', 's7', 's8'],
  experience: ['s3', 's6', 's9', 'mobiik', 'rocket', 'blife', 'midoc', 'skytex'],
  soft: ['mobiik', 'rocket', 'blife', 'midoc', 'skytex'],
};

/**
 * Decorative squares that sway sideways behind a section.
 * The parent must be `relative isolate` so the squares stay behind its content.
 */
@Component({
  selector: 'app-moving-squares',
  host: { 'aria-hidden': 'true' },
  template: `
    @for (square of squares(); track square) {
      <span [class]="square"></span>
    }
  `,
  styleUrl: './moving-squares.css',
})
export class MovingSquares {
  readonly variant = input<SquaresVariant>('hero');
  protected readonly squares = computed(() => VARIANTS[this.variant()]);
}
