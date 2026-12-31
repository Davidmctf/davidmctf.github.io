import { DOCUMENT, effect, inject, Service, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { LanguageService } from './language.service';

const SITE = 'https://davidmctf.github.io';

/**
 * Writes the title, description, canonical URL and link preview of each page, in the active
 * language. The `title` of each route is a key of `meta` in the translation files.
 */
@Service()
export class PageMetaStrategy extends TitleStrategy {
  private readonly page = signal<{ key: string; url: string } | undefined>(undefined);

  constructor() {
    super();
    const document = inject(DOCUMENT);
    const title = inject(Title);
    const meta = inject(Meta);
    const transloco = inject(TranslocoService);
    const { currentLang } = inject(LanguageService);

    effect(() => {
      const page = this.page();
      const lang = currentLang();
      if (!page) return;
      const text = (name: string) =>
        transloco.translate<string>(`meta.${page.key}.${name}`, {}, lang);

      title.setTitle(text('title'));
      meta.updateTag({ name: 'description', content: text('description') });
      meta.updateTag({ property: 'og:title', content: text('title') });
      meta.updateTag({ property: 'og:description', content: text('description') });
      meta.updateTag({ property: 'og:url', content: page.url });
      document.querySelector('link[rel=canonical]')?.setAttribute('href', page.url);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const key = this.buildTitle(snapshot);
    // GitHub Pages serves each page from a folder, so its address ends in "/"
    const path = snapshot.url.replace(/[?#].*/, '').replace(/\/*$/, '/');
    this.page.set(key ? { key, url: SITE + path } : undefined);
  }
}
