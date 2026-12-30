import {
  afterRenderEffect,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { SKILL_LEVELS, SkillCategory } from '@core/models/profile.model';
import { LanguageService } from '@presentation/store/language.service';
import { ThemeService } from '@presentation/store/theme.service';

Chart.register(BarController, BarElement, CategoryScale, Legend, LinearScale, Tooltip);

/** One hue, from the lowest to the highest level. Contrast checked against each surface. */
const COLORS = {
  light: {
    levels: ['#4fb3c9', '#0891b2', '#155e75'],
    text: '#334155',
    grid: '#e2e8f0',
    surface: '#ffffff',
  },
  dark: {
    levels: ['#0e7490', '#22b8d3', '#a5f3fc'],
    text: '#cbd5e1',
    grid: '#1e293b',
    surface: '#020617',
  },
};

@Component({
  selector: 'app-skills-chart',
  imports: [TranslocoPipe],
  host: { class: 'block h-full' },
  template: `<canvas
    #canvas
    role="img"
    [attr.aria-label]="'skills.chartLabel' | transloco"
  ></canvas>`,
})
export class SkillsChart {
  readonly categories = input.required<readonly SkillCategory[]>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly theme = inject(ThemeService);
  private readonly language = inject(LanguageService);
  private readonly transloco = inject(TranslocoService);
  private chart?: Chart;

  constructor() {
    afterRenderEffect(() => {
      const colors = this.theme.isDark() ? COLORS.dark : COLORS.light;
      const lang = this.language.currentLang();
      const translate = (key: string) => this.transloco.translate<string>(key, {}, lang);
      const categories = this.categories();

      this.chart?.destroy();
      this.chart = new Chart(this.canvas().nativeElement, {
        type: 'bar',
        data: {
          labels: categories.map(({ id }) => translate(`skills.categories.${id}`)),
          datasets: SKILL_LEVELS.map((level, i) => ({
            label: translate(`skills.levels.${level}`),
            data: categories.map(({ skills }) => skills.filter((s) => s.level === level).length),
            backgroundColor: colors.levels[i],
            borderColor: colors.surface,
            borderWidth: { right: 2 },
            borderRadius: 4,
            maxBarThickness: 22,
          })),
        },
        options: {
          indexAxis: 'y',
          maintainAspectRatio: false,
          animation: false,
          interaction: { mode: 'index', axis: 'y', intersect: false },
          scales: {
            x: {
              stacked: true,
              ticks: { stepSize: 1, color: colors.text },
              grid: { color: colors.grid },
              border: { display: false },
            },
            y: {
              stacked: true,
              ticks: { color: colors.text, autoSkip: false },
              grid: { display: false },
              border: { color: colors.grid },
            },
          },
          plugins: {
            legend: { position: 'bottom', labels: { color: colors.text, boxWidth: 14 } },
            tooltip: { filter: (item) => item.parsed.x !== 0 },
          },
        },
      });
    });
    inject(DestroyRef).onDestroy(() => this.chart?.destroy());
  }
}
