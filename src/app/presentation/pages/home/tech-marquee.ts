import { Component, model } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-tech-marquee',
  imports: [TranslocoPipe],
  template: `
    <section class="px-6 py-14 text-center" aria-labelledby="stack-title">
      <div class="mb-8 flex items-center justify-center gap-3">
        <h2 id="stack-title" class="text-lg font-bold text-primary-700 dark:text-primary-300">
          {{ 'home.stack' | transloco }}
        </h2>
        <button
          type="button"
          class="flex size-9 items-center justify-center rounded-full text-primary-700 hover:bg-surface-200 motion-reduce:hidden dark:text-primary-300 dark:hover:bg-surface-800"
          [attr.aria-label]="(paused() ? 'home.playMotion' : 'home.pauseMotion') | transloco"
          (click)="paused.set(!paused())"
        >
          <i [class]="paused() ? 'pi pi-play' : 'pi pi-pause'" aria-hidden="true"></i>
        </button>
      </div>
      <div class="viewport mx-auto max-w-6xl overflow-hidden">
        <div class="track flex w-max">
          <!-- The second copy makes the loop seamless; screen readers skip it -->
          @for (copy of [0, 1]; track copy) {
            <ul
              class="flex shrink-0 gap-6 pr-6"
              [class.copy]="copy === 1"
              [attr.aria-hidden]="copy === 1 ? 'true' : null"
            >
              @for (tech of technologies; track tech.name) {
                <li
                  class="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-800 px-5 py-3 text-lg font-medium text-slate-100"
                >
                  <i [class]="tech.icon" class="text-2xl text-primary-300" aria-hidden="true"></i>
                  {{ tech.name }}
                </li>
              }
            </ul>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .viewport {
      mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
    }
    .track {
      animation: marquee 40s linear infinite;
      animation-play-state: var(--motion, running);
    }
    .viewport:hover .track {
      animation-play-state: paused;
    }
    @keyframes marquee {
      to {
        transform: translateX(-50%);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .viewport {
        mask-image: none;
      }
      .track {
        width: auto;
        animation: none;
      }
      ul {
        flex-wrap: wrap;
        justify-content: center;
        flex-shrink: 1;
      }
      .copy {
        display: none;
      }
    }
  `,
})
export class TechMarquee {
  readonly paused = model(false);

  protected readonly technologies = [
    { name: 'Angular', icon: 'fa-brands fa-angular' },
    { name: 'React', icon: 'fa-brands fa-react' },
    { name: 'Node.js', icon: 'fa-brands fa-node-js' },
    { name: 'Laravel', icon: 'fa-brands fa-laravel' },
    { name: 'Symfony', icon: 'fa-brands fa-symfony' },
    { name: 'PHP', icon: 'fa-brands fa-php' },
    { name: 'Python', icon: 'fa-brands fa-python' },
    { name: 'Rust', icon: 'fa-brands fa-rust' },
    { name: 'Docker', icon: 'fa-brands fa-docker' },
    { name: 'AWS', icon: 'fa-brands fa-aws' },
    { name: 'Azure', icon: 'fa-brands fa-microsoft' },
    { name: 'Shopify', icon: 'fa-brands fa-shopify' },
    { name: 'Android', icon: 'fa-brands fa-android' },
    { name: 'Git', icon: 'fa-brands fa-git-alt' },
  ];
}
