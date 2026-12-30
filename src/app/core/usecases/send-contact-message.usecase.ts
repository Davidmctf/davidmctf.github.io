import { inject, Service } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { ContactMessage } from '@core/models/contact-message.model';
import { ContactRepository } from '@core/repositories/contact.repository';

@Service()
export class SendContactMessageUseCase {
  private readonly repository = inject(ContactRepository);

  /** Emits whether the message was accepted. */
  execute(message: ContactMessage): Observable<boolean> {
    // Only bots fill the hidden field: report success so they do not try again
    if (message.botcheck) return of(true);

    const phone = message.phone?.replace(/[^\d ]/g, '').trim();
    return this.repository
      .send({
        name: message.name.trim(),
        email: message.email.trim(),
        phone: phone ? `${message.countryCode?.dial ?? ''} ${phone}`.trim() : '',
        company: message.company?.trim(),
        interest: message.interest,
        message: message.message.trim(),
      })
      .pipe(map((response) => response.success));
  }
}
