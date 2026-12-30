import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeMx from '@angular/common/locales/es-MX';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  TitleStrategy,
  withComponentInputBinding,
  withHashLocation,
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
    provideHttpClient(),
    providePrimeNG(PrimeNgConfig),
    provideTransloco(translocoOptions),
    provideTranslationsPreload(),
    provideCoreFeature(),
    provideRouter(
      routes,
      // GitHub Pages has no server-side rewrites; also keeps the previous site's URLs valid
      withHashLocation(),
      withComponentInputBinding(),
      withRouterConfig({ paramsInheritanceStrategy: 'always', onSameUrlNavigation: 'reload' }),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    { provide: TitleStrategy, useExisting: PageMetaStrategy },
    { provide: LOCALE_ID, useValue: 'es-MX' },
  ],
};
