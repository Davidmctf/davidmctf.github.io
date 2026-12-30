import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { buildWhatsAppLink } from '@infrastructure/config/whatsapp.config';

@Component({
  selector: 'app-whatsapp-button',
  imports: [TranslocoPipe],
  template: `
    <a
      [href]="link('whatsapp.message' | transloco)"
      target="_blank"
      rel="noopener noreferrer"
      [attr.aria-label]="'whatsapp.label' | transloco"
      class="fixed right-4 bottom-4 z-40 flex size-13 items-center justify-center rounded-full bg-[#128c4b] text-white shadow-lg transition-transform hover:scale-108 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary motion-reduce:transition-none md:right-6 md:bottom-6 md:size-15"
    >
      <i class="fa-brands fa-whatsapp text-3xl" aria-hidden="true"></i>
    </a>
  `,
})
export class WhatsappButton {
  protected readonly link = buildWhatsAppLink;
}
