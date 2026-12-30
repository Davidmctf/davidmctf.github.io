import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { translocoOptions } from '@infrastructure/config/translation.config';
import { LanguageService } from './language.service';

describe('LanguageService', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideTransloco(translocoOptions),
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  it('starts in Spanish', () => {
    const service = TestBed.inject(LanguageService);
    TestBed.inject(ApplicationRef).tick();
    expect(service.currentLang()).toBe('es-MX');
  });

  it('switches to English, translates and remembers the choice', async () => {
    const service = TestBed.inject(LanguageService);
    const app = TestBed.inject(ApplicationRef);
    app.tick();

    const toggled = service.toggle();
    http.match('i18n/en-US.json').forEach((request) => request.flush({ nav: { home: 'Home' } }));
    http.match('i18n/es-MX.json').forEach((request) => request.flush({ nav: { home: 'Inicio' } }));
    await toggled;
    app.tick();

    expect(service.currentLang()).toBe('en-US');
    expect(TestBed.inject(TranslocoService).translate('nav.home')).toBe('Home');
    expect(document.documentElement.lang).toBe('en-US');
    expect(localStorage.getItem('portafolio-lang')).toBe('en-US');
  });
});
