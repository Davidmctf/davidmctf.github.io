import { inject, isDevMode, provideAppInitializer } from '@angular/core';
import { TranslocoOptions, TranslocoService } from '@jsverse/transloco';
import { forkJoin } from 'rxjs';
import { TranslateHttpLoader } from '../i18n/translate-loader.service';

const LANGS = ['es-MX', 'en-US'];

export const translocoOptions: TranslocoOptions = {
  config: {
    availableLangs: LANGS,
    defaultLang: 'es-MX',
    fallbackLang: 'es-MX',
    reRenderOnLangChange: true,
    prodMode: !isDevMode(),
  },
  loader: TranslateHttpLoader,
};

/** Loads every language before the first render, so switching language never shows raw keys. */
export function provideTranslationsPreload() {
  return provideAppInitializer(() => {
    const transloco = inject(TranslocoService);
    return forkJoin(LANGS.map((lang) => transloco.load(lang)));
  });
}
