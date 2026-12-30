import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  email,
  FieldTree,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  validate,
} from '@angular/forms/signals';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { InterestOptions } from '@core/models/contact-message.model';
import { ContactStore } from '@presentation/store/contact.store';
import { INTERESTS, PHONE_CODES } from './contact-options';
import { FieldError } from './field-error';

const EMPTY_FORM = {
  name: '',
  email: '',
  country: PHONE_CODES[0].code,
  phone: '',
  company: '',
  interest: '',
  message: '',
  botcheck: '',
};

@Component({
  selector: 'app-contact-form',
  imports: [
    ButtonModule,
    FieldError,
    FloatLabelModule,
    FormField,
    FormRoot,
    InputGroupAddonModule,
    InputGroupModule,
    InputMaskModule,
    InputTextModule,
    SelectModule,
    TextareaModule,
    ToastModule,
    TranslocoPipe,
  ],
  providers: [MessageService],
  templateUrl: './contact-form.html',
  // PrimeNG paints a field red as soon as it is invalid, so an untouched form would start in red.
  // `quiet` gives those fields their normal colors until the user leaves them.
  styles: `
    .quiet {
      --p-floatlabel-invalid-color: var(--p-floatlabel-color);
      --p-inputtext-invalid-border-color: var(--p-inputtext-border-color);
      --p-select-invalid-border-color: var(--p-select-border-color);
      --p-textarea-invalid-border-color: var(--p-textarea-border-color);
    }

    .quiet:focus-within {
      --p-floatlabel-invalid-color: var(--p-floatlabel-focus-color);
      --p-inputtext-invalid-border-color: var(--p-inputtext-focus-border-color);
      --p-select-invalid-border-color: var(--p-select-focus-border-color);
      --p-textarea-invalid-border-color: var(--p-textarea-focus-border-color);
    }
  `,
})
export class ContactForm {
  private readonly store = inject(ContactStore);
  private readonly toast = inject(MessageService);
  private readonly transloco = inject(TranslocoService);
  private readonly interestLabels = toSignal(
    this.transloco.selectTranslateObject<Record<string, string>>('contact.interests'),
  );

  protected readonly sending = this.store.sending;
  protected readonly phoneOptions = PHONE_CODES.map((phone) => ({
    ...phone,
    label: `${phone.name} ${phone.dial}`,
  }));
  protected readonly interestOptions = computed<InterestOptions[]>(() =>
    INTERESTS.map(({ key, value }) => ({ value, label: this.interestLabels()?.[key] ?? value })),
  );

  private readonly model = signal(EMPTY_FORM);
  protected readonly form = form(
    this.model,
    (path) => {
      required(path.name);
      minLength(path.name, 2);
      required(path.email);
      email(path.email);
      // The mask allows partial numbers, so that leaving the field does not erase them
      validate(path.phone, ({ value }) => {
        const digits = value().replace(/\D/g, '').length;
        return digits === 0 || digits >= 9 ? null : { kind: 'phone' };
      });
      required(path.interest);
      required(path.message);
      minLength(path.message, 20);
    },
    {
      submission: {
        action: () => this.send(),
        // By id, because focusBoundControl() does not reach the input inside PrimeNG components
        onInvalid: (field) => {
          const firstInvalid = field().errorSummary()[0]?.fieldTree().keyInParent();
          document.getElementById(`${firstInvalid}`)?.focus();
        },
      },
    },
  );

  // PrimeNG renders the focusable element inside; these reach it
  protected readonly phoneAttributes = computed(() => ({
    pcInputText: { root: this.errorAttributes('phone') },
  }));
  protected readonly interestAttributes = computed(() => ({
    label: this.errorAttributes('interest'),
  }));

  protected showsError(field: FieldTree<string>): boolean {
    return field().touched() && field().invalid();
  }

  private errorAttributes(name: 'phone' | 'interest') {
    return {
      'aria-describedby': `${name}-error`,
      'aria-invalid': this.showsError(this.form[name]),
    };
  }

  private async send(): Promise<void> {
    const { country, ...message } = this.model();
    const sent = await this.store.send({
      ...message,
      countryCode: PHONE_CODES.find(({ code }) => code === country),
    });
    const result = sent ? 'success' : 'error';
    this.toast.clear();
    this.toast.add({
      severity: result,
      summary: this.transloco.translate(`contact.toast.${result}Title`),
      detail: this.transloco.translate(`contact.toast.${result}Detail`),
      life: sent ? 6000 : 10000,
    });
    if (sent) this.form().reset(EMPTY_FORM);
  }
}
