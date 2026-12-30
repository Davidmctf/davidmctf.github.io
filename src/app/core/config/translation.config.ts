import { APP_INITIALIZER } from '@angular/core';
import { TranslocoOptions, TranslocoService } from '@jsverse/transloco';
import { TranslateHttpLoader } from '../services/translate-loader.service';

function preloadTranslations(transloco: TranslocoService) {
  const langs = transloco.getAvailableLangs() as string[];
  return () => Promise.all(langs.map((lang) => transloco.load(lang).toPromise()));
}

export const TranslocoOptionsDef: TranslocoOptions = {
  config: {
    availableLangs: ['es-MX', 'en-US'],
    defaultLang: 'es-MX',
    fallbackLang: 'es-MX',
    reRenderOnLangChange: true,
  },
  loader: TranslateHttpLoader,
};

export const ProvideTranslations = {
  provide: APP_INITIALIZER,
  useFactory: preloadTranslations,
  deps: [TranslocoService],
  multi: true,
};
