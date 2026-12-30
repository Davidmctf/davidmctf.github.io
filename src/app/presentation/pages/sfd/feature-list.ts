import { Component } from '@angular/core';
import { injectSfdTexts } from './sfd-texts';

@Component({
  selector: 'app-feature-list',
  template: `
    <ul class="grid gap-x-8 gap-y-2 md:grid-cols-2">
      @for (feature of texts().technicalDocs.features; track $index) {
        <li class="flex gap-2">
          <i class="pi pi-check-circle mt-0.5 text-(--sfd-success)" aria-hidden="true"></i
          >{{ feature }}
        </li>
      }
    </ul>
  `,
})
export class FeatureList {
  protected readonly texts = injectSfdTexts();
}
