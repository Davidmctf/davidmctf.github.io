import { inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ResolveFn } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { forkJoin, map } from 'rxjs';

export type SfdTexts = typeof import('../../../../../public/i18n/sfd/es-MX.json');

/** Loads the texts of this page in every language, so switching language never shows raw keys. */
export const sfdTextsResolver: ResolveFn<boolean> = () => {
  const transloco = inject(TranslocoService);
  const langs = transloco.getAvailableLangs() as string[];
  return forkJoin(langs.map((lang) => transloco.load(`sfd/${lang}`))).pipe(map(() => true));
};

/** The texts of the page in the active language. Needs `sfdTextsResolver` on the route. */
export function injectSfdTexts(): Signal<SfdTexts> {
  const transloco = inject(TranslocoService);
  return toSignal(transloco.selectTranslateObject<SfdTexts>('sfd'), {
    initialValue: transloco.translateObject<SfdTexts>('sfd'),
  });
}
