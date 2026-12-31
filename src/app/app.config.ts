import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeMx from '@angular/common/locales/es-MX';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
} from '@angular/router';
import { provideTransloco } from '@jsverse/transloco';
import { providePrimeNG } from 'primeng/config';
import { routes } from './app.routes';
import { PrimeNgConfig } from '@infrastructure/config/prime-ng.config';
import {
  provideTranslationsPreload,
  translocoOptions,
} from '@infrastructure/config/translation.config';
import { PageMetaStrategy } from '@presentation/store/page-meta.strategy';
import { provideCoreFeature } from '@infrastructure/providers/core.providers';

registerLocaleData(localeMx, 'es');

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(),
    providePrimeNG(PrimeNgConfig),
    provideTransloco(translocoOptions),
    provideTranslationsPreload(),
    provideCoreFeature(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withRouterConfig({ paramsInheritanceStrategy: 'always', onSameUrlNavigation: 'reload' }),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    { provide: TitleStrategy, useExisting: PageMetaStrategy },
    { provide: LOCALE_ID, useValue: 'es-MX' },
  ],
};
