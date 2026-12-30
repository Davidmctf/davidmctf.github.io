import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { ContactMessage, ContactResponse } from '@core/models/contact-message.model';
import { ContactRepository } from '@core/repositories/contact.repository';
import { environment } from '@env/environment';

const ENDPOINT = 'https://api.web3forms.com/submit';

@Service()
export class ContactHttpRepository implements ContactRepository {
  private readonly http = inject(HttpClient);

  send(message: ContactMessage): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(
      ENDPOINT,
      {
        access_key: environment.web3formsAccessKey,
        subject: `Portafolio: ${message.name} — ${message.interest}`,
        ...message,
      },
      { headers: { Accept: 'application/json' } },
    );
  }
}
