import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { CONTACT } from '@infrastructure/config/contact.config';
import { buildWhatsAppLink } from '@infrastructure/config/whatsapp.config';
import { Logo } from '@shared/components/logo';
import { NAV_LINKS } from './nav-links';

@Component({
  selector: 'app-footer',
  imports: [Logo, RouterLink, TranslocoPipe],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly links = NAV_LINKS;
  protected readonly contact = CONTACT;
  protected readonly whatsappLink = buildWhatsAppLink;
  protected readonly year = new Date().getFullYear();
}
