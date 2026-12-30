import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { MovingSquares } from '@shared/components/moving-squares';
import { AgentConfig } from './sections/agent-config';
import { AgentExamples } from './sections/agent-examples';
import { Analysis } from './sections/analysis';
import { Dictionary } from './sections/dictionary';
import { IntroExample } from './sections/intro-example';
import { Introduction } from './sections/introduction';
import { TechnicalDocs } from './sections/technical-docs';
import { UniversalRules } from './sections/universal-rules';
import { SectionIndex } from './section-index';
import { CodeClipboard } from './code-clipboard';
import { injectSfdTexts } from './sfd-texts';

@Component({
  selector: 'app-sfd',
  imports: [
    AgentConfig,
    AgentExamples,
    Analysis,
    Dictionary,
    IntroExample,
    Introduction,
    MovingSquares,
    RouterLink,
    SectionIndex,
    TechnicalDocs,
    ToastModule,
    UniversalRules,
  ],
  providers: [CodeClipboard, MessageService],
  // The sections share one stylesheet; every rule in it is nested under `app-sfd`
  encapsulation: ViewEncapsulation.None,
  styleUrl: './sfd.css',
  template: `
    <!-- Below the sticky navbar, which would cover it -->
    <p-toast
      class="top-24! max-w-[calc(100vw-2.5rem)] [&_.p-toast-summary]:text-surface-950! dark:[&_.p-toast-summary]:text-surface-0!"
    />
    @let t = texts().page;
    <section
      class="sfd-hero relative isolate flex min-h-[calc(100vh-4.4rem)] flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
    >
      <app-moving-squares />
      <h1 class="mb-4 max-w-xl text-4xl font-semibold md:text-5xl">{{ t.title }}</h1>
      <p class="max-w-xl text-lg text-balance">{{ t.subtitle }}</p>
      <dl class="mt-10 grid w-full max-w-2xl gap-4 sm:grid-cols-3">
        @for (stat of t.stats; track $index) {
          <div class="sfd-card flex flex-col-reverse justify-end backdrop-blur-sm">
            <dt class="text-sm">{{ stat.label }}</dt>
            <dd class="text-4xl font-bold text-(--sfd-accent)">{{ stat.value }}</dd>
          </div>
        }
      </dl>
      <a
        routerLink="/sfd-project"
        fragment="intro-example"
        class="mt-10 inline-flex items-center gap-2 rounded-full bg-(--sfd-accent) px-6 py-3 font-semibold text-(--sfd-from) transition-opacity hover:opacity-90"
      >
        {{ t.start }}<i class="pi pi-arrow-down" aria-hidden="true"></i>
      </a>
    </section>
    <app-section-index />
    <div class="sfd-sections">
      <app-intro-example />
      <app-introduction />
      <app-analysis />
      <app-dictionary />
      <app-technical-docs />
      <app-universal-rules />
      <app-agent-config />
      <app-agent-examples />
    </div>
  `,
})
export class Sfd {
  protected readonly texts = injectSfdTexts();
}
