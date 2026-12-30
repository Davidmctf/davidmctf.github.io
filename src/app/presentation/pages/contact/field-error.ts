import { Component, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';

/** Shows how to fix a field once the user has left it with an invalid value. */
@Component({
  selector: 'app-field-error',
  imports: [TranslocoPipe],
  template: `
    <p [id]="name() + '-error'" class="mt-1 text-sm text-red-700 empty:hidden dark:text-red-300">
      @if (visible()) {
        {{ 'contact.errors.' + name() | transloco }}
      }
    </p>
  `,
})
export class FieldError {
  readonly field = input.required<FieldTree<string>>();
  readonly name = input.required<string>();

  protected readonly visible = computed(() => {
    const state = this.field()();
    return state.touched() && state.invalid();
  });
}
