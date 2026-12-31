import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { WhatsappButton } from '@presentation/components/whatsapp-button';
import { CursorGlow } from '@shared/components/cursor-glow';
import { Footer } from './footer';
import { Navbar } from './navbar';

const NAVBAR_HEIGHT = 80;

@Component({
  selector: 'app-layout',
  imports: [CursorGlow, Footer, Navbar, RouterOutlet, TranslocoPipe, WhatsappButton],
  host: { class: 'flex min-h-screen flex-col' },
  template: `
    <!-- A button, not a link: with <base href="/">, href="#main" would go to the home page -->
    <button
      type="button"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-surface-900 focus:px-4 focus:py-2 focus:text-white"
      (click)="main.focus()"
    >
      {{ 'nav.skip' | transloco }}
    </button>
    <app-navbar />
    <main #main tabindex="-1" class="flex-1 outline-none">
      <router-outlet />
      <app-whatsapp-button />
    </main>
    <app-footer />
    <app-cursor-glow />
  `,
})
export class Layout {
  constructor() {
    // Keeps section titles visible below the sticky navbar when following an anchor.
    inject(ViewportScroller).setOffset([0, NAVBAR_HEIGHT]);
  }
}
