import { effect, inject, Service, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { LanguageService } from './language.service';

/**
 * Writes the title and description of the page in the active language.
 * The `title` of each route is a key of `meta` in the translation files.
 */
@Service()
export class PageMetaStrategy extends TitleStrategy {
  private readonly page = signal<string | undefined>(undefined);

  constructor() {
    super();
    const title = inject(Title);
    const meta = inject(Meta);
    const transloco = inject(TranslocoService);
    const { currentLang } = inject(LanguageService);

    effect(() => {
      const page = this.page();
      const lang = currentLang();
      if (!page) return;
      title.setTitle(transloco.translate<string>(`meta.${page}.title`, {}, lang));
      meta.updateTag({
        name: 'description',
        content: transloco.translate<string>(`meta.${page}.description`, {}, lang),
      });
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.page.set(this.buildTitle(snapshot));
  }
}
