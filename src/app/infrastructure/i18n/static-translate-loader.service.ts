import { Service } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import en from '../../../../public/i18n/en-US.json';
import es from '../../../../public/i18n/es-MX.json';
import sfdEn from '../../../../public/i18n/sfd/en-US.json';
import sfdEs from '../../../../public/i18n/sfd/es-MX.json';

const FILES: Record<string, Translation> = {
  'es-MX': es,
  'en-US': en,
  'sfd/es-MX': sfdEs,
  'sfd/en-US': sfdEn,
};

/** Translations for the build, where there is no web server to request them from. */
@Service()
export class StaticTranslateLoader implements TranslocoLoader {
  getTranslation(lang: string): Observable<Translation> {
    return of(FILES[lang]);
  }
}
