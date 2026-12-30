import { inject, Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';
import { injectSfdTexts } from './sfd-texts';

/** Copies code and reports the result. Provided by the page, next to its toast. */
@Injectable()
export class CodeClipboard {
  private readonly toast = inject(MessageService);
  private readonly texts = injectSfdTexts();

  async copy(code: string): Promise<void> {
    const { copied, copyFailed } = this.texts().common;
    this.toast.clear();
    try {
      await navigator.clipboard.writeText(code);
      this.toast.add({ severity: 'success', summary: copied, life: 3000 });
    } catch {
      this.toast.add({ severity: 'error', summary: copyFailed, life: 6000 });
    }
  }
}
