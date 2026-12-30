import { Observable } from 'rxjs';
import { ContactMessage, ContactResponse } from '@core/models/contact-message.model';

export abstract class ContactRepository {
  abstract send(message: ContactMessage): Observable<ContactResponse>;
}
