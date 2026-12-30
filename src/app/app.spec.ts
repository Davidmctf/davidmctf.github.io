import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { translocoOptions } from '@infrastructure/config/translation.config';
import { provideCoreFeature } from '@infrastructure/providers/core.providers';
import { routes } from './app.routes';

const langs = {
  'es-MX': { whatsapp: { message: 'Hola David' }, nav: { contact: 'Contacto' } },
  'en-US': { whatsapp: { message: 'Hi David' }, nav: { contact: 'Contact' } },
};

describe('App shell', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          langs,
          translocoConfig: translocoOptions.config,
          preloadLangs: true,
        }),
      ],
      providers: [provideZonelessChangeDetection(), provideRouter(routes), provideCoreFeature()],
    });
    harness = await RouterTestingHarness.create('/');
    await harness.fixture.whenStable();
    page = harness.fixture.nativeElement;
  });

  it('shows the layout with navbar, footer and WhatsApp button', () => {
    expect(page.querySelector('app-navbar')).toBeTruthy();
    expect(page.querySelector('app-footer')).toBeTruthy();
    expect(page.querySelector('app-whatsapp-button a')).toBeTruthy();
  });

  it.each(['/proyectos', '/profile', '/home'])('sends the old URL %s to home', async (url) => {
    await harness.navigateByUrl(url);
    expect(TestBed.inject(Router).url).toBe('/');
    expect(page.querySelector('app-home')).toBeTruthy();
  });

  it('opens the mobile menu and closes it with Escape', async () => {
    const button = page.querySelector<HTMLButtonElement>('[aria-controls="main-menu"]')!;
    button.click();
    await harness.fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');

    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await harness.fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('writes the WhatsApp message in the active language', async () => {
    const link = page.querySelector<HTMLAnchorElement>('app-whatsapp-button a')!;
    expect(link.href).toContain('Hola%20David');

    page.querySelector<HTMLButtonElement>('app-navbar button')!.click();
    await vi.waitFor(() => expect(link.href).toContain('Hi%20David'));
  });

  it('lists every job, newest first', () => {
    const companies = [...page.querySelectorAll('app-experience article > .badge')];
    expect(companies.map((company) => company.textContent?.trim())).toEqual([
      'Grupo Licorera del Sur',
      'mobiik',
      'The Rocket Code',
      'BLIFE',
      'MIDOCONLINE',
      'Skytex México',
      'Veterinaria Contla',
    ]);
  });

  it('pauses the animations of the home page', async () => {
    const home = page.querySelector<HTMLElement>('app-home')!;
    expect(home.style.getPropertyValue('--motion')).toBe('running');
    page.querySelector<HTMLButtonElement>('app-tech-marquee button')!.click();
    await harness.fixture.whenStable();
    expect(home.style.getPropertyValue('--motion')).toBe('paused');
  });
});
