import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';

/** Blurred halo that follows the mouse. Inactive on touch screens and with reduced motion. */
@Component({
  selector: 'app-cursor-glow',
  host: { 'aria-hidden': 'true' },
  template: '',
  styles: `
    :host {
      position: fixed;
      top: -200px;
      left: -200px;
      z-index: 9999;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background: radial-gradient(
        circle,
        rgb(from var(--p-primary-500) r g b / 0.25) 0%,
        rgb(from var(--p-primary-500) r g b / 0.08) 40%,
        transparent 70%
      );
      filter: blur(40px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
      will-change: transform;
    }
  `,
})
export class CursorGlow {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const enabled = window.matchMedia?.(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      ).matches;
      if (!enabled) return;

      let frame = 0;
      const listeners = new AbortController();
      const options = { signal: listeners.signal, passive: true };

      // Written straight to the element: a signal here would run change detection on every move.
      document.addEventListener(
        'mousemove',
        ({ clientX, clientY }) => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            element.style.transform = `translate(${clientX}px, ${clientY}px)`;
            element.style.opacity = '1';
          });
        },
        options,
      );
      document.documentElement.addEventListener(
        'mouseleave',
        () => {
          cancelAnimationFrame(frame);
          element.style.opacity = '0';
        },
        options,
      );
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        listeners.abort();
      });
    });
  }
}
