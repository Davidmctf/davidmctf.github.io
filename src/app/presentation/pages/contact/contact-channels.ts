import { Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CONTACT } from '@infrastructure/config/contact.config';
import { buildWhatsAppLink } from '@infrastructure/config/whatsapp.config';

@Component({
  selector: 'app-contact-channels',
  imports: [TranslocoPipe],
  template: `
    <h2 class="mb-4 text-xl font-semibold">{{ 'contact.channels' | transloco }}</h2>
    <ul class="flex flex-col gap-3">
      <li>
        <a
          [href]="whatsappLink('whatsapp.message' | transloco)"
          target="_blank"
          rel="noopener noreferrer"
          [class]="card"
        >
          <i [class]="icon + ' fa-brands fa-whatsapp'" aria-hidden="true"></i>
          <span>
            <span class="block font-semibold">WhatsApp</span>
            <span [class]="detail">{{ 'whatsapp.label' | transloco }}</span>
          </span>
        </a>
      </li>
      <li>
        <a [href]="'mailto:' + contact.email" [class]="card">
          <i [class]="icon + ' pi pi-envelope'" aria-hidden="true"></i>
          <span class="min-w-0">
            <span class="block font-semibold">{{ 'contact.email' | transloco }}</span>
            <span [class]="detail">{{ contact.email }}</span>
          </span>
        </a>
      </li>
      <li>
        <a [href]="contact.linkedin" target="_blank" rel="noopener noreferrer" [class]="card">
          <i [class]="icon + ' fa-brands fa-linkedin'" aria-hidden="true"></i>
          <span>
            <span class="block font-semibold">LinkedIn</span>
            <span [class]="detail">davidmct</span>
          </span>
        </a>
      </li>
    </ul>
  `,
})
export class ContactChannels {
  protected readonly contact = CONTACT;
  protected readonly whatsappLink = buildWhatsAppLink;

  protected readonly card =
    'flex items-center gap-4 rounded-2xl border border-surface-200 bg-surface-0 p-4 shadow-sm transition-colors hover:border-primary-600 dark:border-surface-700 dark:bg-surface-900 dark:hover:border-primary-400';
  protected readonly icon =
    'w-8 shrink-0 text-center text-2xl! text-primary-700 dark:text-primary-300';
  protected readonly detail = 'block break-words text-sm text-surface-600 dark:text-surface-300';
}
