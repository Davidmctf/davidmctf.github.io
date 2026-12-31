import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { CONTACT } from '@infrastructure/config/contact.config';
import { MovingSquares } from '@shared/components/moving-squares';

@Component({
  selector: 'app-hero',
  imports: [MovingSquares, RouterLink, TranslocoPipe],
  template: `
    <section
      class="relative isolate flex min-h-[calc(100vh-9rem)] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
    >
      <div class="blobs" aria-hidden="true"><span></span><span></span><span></span></div>
      <app-moving-squares />
      <!-- The heading includes the name, for search engines and screen readers -->
      <h1>
        <span class="mb-6 block text-5xl font-bold md:text-7xl">{{
          'home.greeting' | transloco
        }}</span>&ngsp;<span class="block max-w-3xl text-lg font-normal md:text-2xl">{{
          'home.intro' | transloco
        }}</span>
      </h1>
      <div class="mt-10 flex flex-wrap justify-center gap-3">
        <a
          routerLink="/contacto"
          class="inline-flex items-center gap-2 rounded-full bg-primary-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-800 dark:bg-primary-400 dark:text-surface-950 dark:hover:bg-primary-300"
        >
          <i class="pi pi-envelope" aria-hidden="true"></i>{{ 'home.contact' | transloco }}
        </a>
        <a
          [href]="cv"
          download="David_Munoz_Cruz_CV.pdf"
          class="inline-flex items-center gap-2 rounded-full border border-primary-700 bg-surface-0/70 px-6 py-3 font-semibold text-primary-800 transition-colors hover:bg-surface-0 dark:border-primary-400 dark:bg-surface-950/70 dark:text-primary-300 dark:hover:bg-surface-900"
        >
          <i class="pi pi-download" aria-hidden="true"></i>{{ 'footer.downloadCv' | transloco }}
        </a>
      </div>
    </section>
  `,
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly cv = CONTACT.cv;
}
