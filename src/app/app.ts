import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ThemeService } from './core/services/theme.service';
import { Logo } from './shared/layout/logo';

@Component({
  imports: [RouterOutlet, ButtonModule, Logo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('portafolio');
  protected readonly theme = inject(ThemeService);
}
