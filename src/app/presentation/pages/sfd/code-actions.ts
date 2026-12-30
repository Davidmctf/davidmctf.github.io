import { Component, computed, DOCUMENT, inject, input } from '@angular/core';
import { Copy } from '@primeicons/angular/copy';
import { Download } from '@primeicons/angular/download';
import { CodeClipboard } from './code-clipboard';
import { injectSfdTexts } from './sfd-texts';

/** Buttons to download or copy a block of code. */
@Component({
  selector: 'app-code-actions',
  imports: [Copy, Download],
  host: { class: 'flex flex-wrap gap-2' },
  template: `
    <button type="button" class="sfd-button" (click)="download()">
      <svg data-p-icon="download" aria-hidden="true"></svg>{{ labels().download }}
    </button>
    <button type="button" class="sfd-button" (click)="clipboard.copy(code())">
      <svg data-p-icon="copy" aria-hidden="true"></svg>{{ labels().copy }}
    </button>
  `,
})
export class CodeActions {
  readonly filename = input.required<string>();
  readonly code = input.required<string>();
  readonly downloadLabel = input<string>();
  readonly copyLabel = input<string>();

  protected readonly clipboard = inject(CodeClipboard);
  private readonly document = inject(DOCUMENT);
  private readonly texts = injectSfdTexts();

  protected readonly labels = computed(() => ({
    download: this.downloadLabel() ?? this.texts().common.download,
    copy: this.copyLabel() ?? this.texts().common.copy,
  }));

  protected download(): void {
    const url = URL.createObjectURL(new Blob([this.code()], { type: 'text/plain;charset=utf-8' }));
    const link = this.document.createElement('a');
    link.href = url;
    link.download = this.filename();
    link.click();
    URL.revokeObjectURL(url);
  }
}
