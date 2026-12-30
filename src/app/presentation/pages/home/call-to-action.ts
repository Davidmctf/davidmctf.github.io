import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { buildWhatsAppLink } from '@infrastructure/config/whatsapp.config';

@Component({
  selector: 'app-call-to-action',
  imports: [RouterLink, TranslocoPipe],
  template: `
    <section class="bg-primary-800 px-6 py-20 text-center text-white">
      <h2 class="mb-4 text-3xl font-bold md:text-4xl">{{ 'cta.title' | transloco }}</h2>
      <p class="mx-auto mb-10 max-w-2xl text-lg">{{ 'cta.subtitle' | transloco }}</p>
      <div class="flex flex-wrap justify-center gap-4">
        <a
          [href]="whatsappLink('whatsapp.message' | transloco)"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary-900 transition-colors hover:bg-primary-100"
        >
          <i class="fa-brands fa-whatsapp text-xl" aria-hidden="true"></i>
          {{ 'whatsapp.label' | transloco }}
        </a>
        <a
          routerLink="/contacto"
          class="inline-flex items-center gap-2 rounded-full border border-white px-6 py-3 font-semibold transition-colors hover:bg-white hover:text-primary-900"
        >
          <i class="pi pi-envelope" aria-hidden="true"></i>{{ 'cta.form' | transloco }}
        </a>
      </div>
    </section>
  `,
})
export class CallToAction {
  protected readonly whatsappLink = buildWhatsAppLink;
}
