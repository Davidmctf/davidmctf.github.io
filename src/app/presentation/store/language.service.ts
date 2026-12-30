import { Injectable, afterNextRender, effect, inject, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';

export type AppLang = 'es-MX' | 'en-US';

const STORAGE_KEY = 'portafolio-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private transloco = inject(TranslocoService);
  readonly currentLang = signal<AppLang>('es-MX');
  private initialized = false;

  constructor() {
    afterNextRender(() => {
      const lang = this.getInitialLang();
      this.transloco.setActiveLang(lang);
      this.currentLang.set(lang);
      this.initialized = true;
    });

    effect(() => {
      const lang = this.currentLang();
      if (typeof localStorage === 'undefined') return;
      document.documentElement.lang = lang;
      if (!this.initialized) return;
      localStorage.setItem(STORAGE_KEY, lang);
    });
  }

  async toggle(): Promise<void> {
    const next: AppLang = this.currentLang() === 'es-MX' ? 'en-US' : 'es-MX';
    await this.setLang(next);
  }

  async setLang(lang: AppLang): Promise<void> {
    await firstValueFrom(this.transloco.load(lang));
    this.currentLang.set(lang);
    this.transloco.setActiveLang(lang);
  }

  private getInitialLang(): AppLang {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en-US' || stored === 'es-MX') return stored;
    return 'es-MX';
  }
}
