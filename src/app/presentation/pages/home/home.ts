import { Component, signal } from '@angular/core';
import { About } from './about';
import { CallToAction } from './call-to-action';
import { Education } from './education';
import { Experience } from './experience';
import { Hero } from './hero';
import { Skills } from './skills';
import { TechMarquee } from './tech-marquee';

@Component({
  selector: 'app-home',
  imports: [About, CallToAction, Education, Experience, Hero, Skills, TechMarquee],
  host: {
    class: 'block',
    // Inherited by the moving squares, the hero blobs and the marquee
    '[style.--motion]': "paused() ? 'paused' : 'running'",
  },
  template: `
    <app-hero />
    <app-tech-marquee [(paused)]="paused" />
    <app-about />
    <app-skills />
    <app-experience />
    <app-education />
    <app-call-to-action />
  `,
})
export class Home {
  protected readonly paused = signal(false);
}
