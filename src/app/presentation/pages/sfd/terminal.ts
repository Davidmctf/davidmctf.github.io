import { Component, computed, inject, input } from '@angular/core';
import { Copy } from '@primeicons/angular/copy';
import { CodeClipboard } from './code-clipboard';
import { highlight } from './highlight';
import { injectSfdTexts } from './sfd-texts';

/** Code inside a macOS style window. */
@Component({
  selector: 'app-terminal',
  imports: [Copy],
  template: `
    <div class="bar">
      <span class="dots" aria-hidden="true"></span>
      <span class="name">{{ name() }}</span>
      <button
        type="button"
        [attr.aria-label]="texts().common.copyCode"
        [title]="texts().common.copyCode"
        (click)="clipboard.copy(code())"
      >
        <svg data-p-icon="copy" aria-hidden="true"></svg>
      </button>
    </div>
    <pre
      [class.small]="small()"
      tabindex="0"
      role="group"
      [attr.aria-label]="name() || texts().common.code"
    ><code>@for (token of tokens(); track $index) {<span [class]="token.kind">{{ token.text }}</span>}</code></pre>
  `,
  styleUrl: './terminal.css',
})
export class Terminal {
  readonly code = input.required<string>();
  readonly name = input('');
  readonly small = input(false);

  protected readonly clipboard = inject(CodeClipboard);
  protected readonly texts = injectSfdTexts();
  protected readonly tokens = computed(() => highlight(this.code()));
}
