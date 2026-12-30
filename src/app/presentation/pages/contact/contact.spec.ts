import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { translocoOptions } from '@infrastructure/config/translation.config';
import { provideCoreFeature } from '@infrastructure/providers/core.providers';
import en from '../../../../../public/i18n/en-US.json';
import es from '../../../../../public/i18n/es-MX.json';
import { Contact } from './contact';

const ENDPOINT = 'https://api.web3forms.com/submit';

describe('Contact page', () => {
  let fixture: ComponentFixture<Contact>;
  let page: HTMLElement;
  let http: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          langs: { 'es-MX': es, 'en-US': en },
          translocoConfig: translocoOptions.config,
          preloadLangs: true,
        }),
      ],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        // No test reaches Web3Forms
        provideHttpClientTesting(),
        provideCoreFeature(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  afterEach(() => http.verify());

  function type(selector: string, value: string) {
    const field = page.querySelector<HTMLInputElement>(selector)!;
    field.value = value;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  }

  async function chooseInterest(label: string) {
    page.querySelector<HTMLElement>('#interest')!.click();
    await fixture.whenStable();
    const option = await vi.waitFor(() => {
      const found = [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
        (item) => item.textContent?.trim() === label,
      );
      expect(found).toBeTruthy();
      return found!;
    });
    option.click();
    await fixture.whenStable();
  }

  async function fillIn() {
    type('#name', ' Ana ');
    type('#email', 'ana@example.com');
    type('#phone', '222 123 4567');
    type('#message', 'Me gustaría platicar contigo sobre un proyecto.');
    await chooseInterest('Vacante');
  }

  async function submit() {
    page
      .querySelector('form')!
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await Promise.resolve();
    fixture.detectChanges();
  }

  it('explains every invalid field and sends nothing', async () => {
    await submit();
    await fixture.whenStable();
    for (const name of ['name', 'email', 'interest', 'message'] as const) {
      expect(page.querySelector(`#${name}-error`)?.textContent?.trim()).toBe(
        es.contact.errors[name],
      );
    }
    expect(page.querySelector('#phone-error')?.textContent?.trim()).toBe('');
    http.expectNone(ENDPOINT);
  });

  it.each(['phone', 'interest'])('moves the focus to %s when it is the first error', async (id) => {
    document.body.append(page);
    type('#name', 'Ana');
    type('#email', 'ana@example.com');
    if (id === 'phone') type('#phone', '222 12');
    // The mask updates the form in a timer
    await new Promise((resolve) => setTimeout(resolve));
    await submit();
    expect(document.activeElement?.id).toBe(id);
    await fixture.whenStable();
    expect(document.activeElement?.getAttribute('aria-invalid')).toBe('true');
    http.expectNone(ENDPOINT);
  });

  it('sends the message with the country code and clears the form', async () => {
    await fillIn();
    await submit();

    const request = http.expectOne(ENDPOINT);
    expect(request.request.body).toMatchObject({
      subject: 'Portafolio: Ana — Vacante',
      name: 'Ana',
      email: 'ana@example.com',
      phone: '+52 222 123 4567',
      interest: 'Vacante',
    });
    expect(request.request.body.access_key).toBeTruthy();
    expect(page.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled).toBe(true);

    request.flush({ success: true, message: 'ok' });
    await vi.waitFor(() => expect(page.textContent).toContain(es.contact.toast.successTitle));
    expect(page.querySelector<HTMLInputElement>('#name')!.value).toBe('');
    expect(page.querySelector('#name-error')?.textContent?.trim()).toBe('');
  });

  it.each([
    ['the request fails', { status: 500, statusText: 'Server Error' }],
    ['Web3Forms rejects it', { status: 200, statusText: 'OK' }],
  ])('keeps the text and shows an error when %s', async (_, options) => {
    await fillIn();
    await submit();
    http.expectOne(ENDPOINT).flush({ success: false, message: 'no' }, options);

    await vi.waitFor(() => expect(page.textContent).toContain(es.contact.toast.errorTitle));
    expect(page.querySelector<HTMLInputElement>('#email')!.value).toBe('ana@example.com');
  });

  it('pretends success to bots without sending', async () => {
    await fillIn();
    type('[hidden] input', 'spam');
    await submit();
    await vi.waitFor(() => expect(page.textContent).toContain(es.contact.toast.successTitle));
    http.expectNone(ENDPOINT);
  });

  it('has the same translation keys in both languages', () => {
    const keys = (value: object, path = ''): string[] =>
      Object.entries(value).flatMap(([key, child]) =>
        typeof child === 'object' ? keys(child, `${path}${key}.`) : `${path}${key}`,
      );
    expect(keys(en).sort()).toEqual(keys(es).sort());
  });
});
