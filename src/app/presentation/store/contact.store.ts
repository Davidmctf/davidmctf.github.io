import { inject, Service, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ContactMessage } from '@core/models/contact-message.model';
import { SendContactMessageUseCase } from '@core/usecases/send-contact-message.usecase';

@Service()
export class ContactStore {
  private readonly sendMessage = inject(SendContactMessageUseCase);
  private readonly _sending = signal(false);

  readonly sending = this._sending.asReadonly();

  /** Resolves to whether the message was accepted; a failed request counts as not accepted. */
  async send(message: ContactMessage): Promise<boolean> {
    this._sending.set(true);
    try {
      return await firstValueFrom(this.sendMessage.execute(message));
    } catch {
      return false;
    } finally {
      this._sending.set(false);
    }
  }
}
