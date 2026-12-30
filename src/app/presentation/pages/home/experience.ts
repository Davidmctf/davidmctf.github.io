import { NgOptimizedImage } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DialogModule } from 'primeng/dialog';
import { TimelineModule } from 'primeng/timeline';
import { Job, Screenshot } from '@core/models/profile.model';
import { ProfileRepository } from '@core/repositories/profile.repository';
import { MovingSquares } from '@shared/components/moving-squares';

interface OpenScreenshot extends Screenshot {
  readonly alt: string;
}

@Component({
  selector: 'app-experience',
  imports: [DialogModule, MovingSquares, NgOptimizedImage, TimelineModule, TranslocoPipe],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  protected readonly jobs = inject(ProfileRepository).getJobs() as Job[];
  protected readonly selected = signal<OpenScreenshot | null>(null);
  protected readonly wide = signal(false);

  protected readonly timelineParts = {
    eventOpposite: { class: 'hidden! lg:block! pt-5! px-6!' },
    eventContent: { class: 'pb-10! pr-0! pl-4! lg:px-6! min-w-0' },
  };

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const query = window.matchMedia?.('(min-width: 1024px)');
      if (!query) return;
      const update = () => this.wide.set(query.matches);
      update();
      query.addEventListener('change', update);
      destroyRef.onDestroy(() => query.removeEventListener('change', update));
    });
  }

  protected altKey(job: Job, screenshot: Screenshot): string {
    return `experience.${job.id}.screenshots.${screenshot.id}`;
  }
}
