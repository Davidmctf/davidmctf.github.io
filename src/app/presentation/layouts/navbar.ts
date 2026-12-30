import { Component, inject, signal } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ButtonModule } from 'primeng/button';
import { LanguageService } from '@presentation/store/language.service';
import { ThemeService } from '@presentation/store/theme.service';
import { Logo } from '@shared/components/logo';
import { NAV_LINKS } from './nav-links';

@Component({
  selector: 'app-navbar',
  imports: [ButtonModule, Logo, RouterLink, RouterLinkActive, TranslocoPipe],
  host: {
    class:
      'sticky top-0 z-50 block border-b border-surface-200 bg-surface-0/85 backdrop-blur-md dark:border-surface-800 dark:bg-surface-950/85',
    '(keydown.escape)': 'open.set(false)',
  },
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly links = NAV_LINKS;
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);
  protected readonly open = signal(false);
  protected readonly activeMatch: IsActiveMatchOptions = {
    paths: 'exact',
    fragment: 'exact',
    queryParams: 'ignored',
    matrixParams: 'ignored',
  };
}
