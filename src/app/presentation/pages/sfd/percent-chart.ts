import {
  afterRenderEffect,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { BarController, BarElement, CategoryScale, Chart, LinearScale, Tooltip } from 'chart.js';
import { ThemeService } from '@presentation/store/theme.service';
import { formatRange } from './platforms';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

/** One hue: the value, and a second step for the part between the lowest and highest value. */
const COLORS = {
  light: { bar: '#0e7490', range: '#4fb3c9', text: '#0f172a', grid: '#cbd5e1' },
  dark: { bar: '#22b8d3', range: '#a5f3fc', text: '#ffffff', grid: '#ffffff26' },
};

export interface PercentBar {
  label: string;
  range: readonly [number, number];
}

function twoLines(text: string): string[] {
  const words = text.split(' ');
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(' '), words.slice(half).join(' ')];
}

@Component({
  selector: 'app-percent-chart',
  host: { class: 'block h-full' },
  template: `<canvas #canvas role="img" [attr.aria-label]="label()"></canvas>`,
})
export class PercentChart {
  readonly bars = input.required<readonly PercentBar[]>();
  readonly label = input.required<string>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly theme = inject(ThemeService);
  private chart?: Chart;

  constructor() {
    afterRenderEffect(() => {
      const colors = this.theme.isDark() ? COLORS.dark : COLORS.light;
      const bars = this.bars();
      const { fontFamily } = getComputedStyle(this.canvas().nativeElement);

      this.chart?.destroy();
      this.chart = new Chart(this.canvas().nativeElement, {
        type: 'bar',
        data: {
          labels: bars.map(({ label }) => label),
          datasets: [
            {
              data: bars.map(({ range }) => range[0]),
              backgroundColor: colors.bar,
              borderRadius: bars.map(({ range }) => (range[0] === range[1] ? 4 : 0)),
              maxBarThickness: 18,
            },
            {
              data: bars.map(({ range }) => range[1] - range[0]),
              backgroundColor: colors.range,
              borderRadius: 4,
              maxBarThickness: 18,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          maintainAspectRatio: false,
          animation: false,
          layout: { padding: { right: 52 } },
          interaction: { mode: 'index', axis: 'y', intersect: false },
          scales: {
            x: {
              stacked: true,
              max: 100,
              ticks: {
                color: colors.text,
                font: { family: fontFamily },
                stepSize: 25,
                callback: (value) => `${value}%`,
              },
              grid: { color: colors.grid },
              border: { display: false },
            },
            y: {
              stacked: true,
              ticks: {
                color: colors.text,
                font: { family: fontFamily },
                autoSkip: false,
                // On narrow screens a long name takes two lines instead of being cut
                callback: (_, index) =>
                  this.canvas().nativeElement.clientWidth < 400
                    ? twoLines(bars[index].label)
                    : bars[index].label,
              },
              grid: { display: false },
              border: { color: colors.grid },
            },
          },
          plugins: {
            tooltip: {
              displayColors: false,
              filter: ({ datasetIndex }) => datasetIndex === 0,
              callbacks: { label: ({ dataIndex }) => formatRange(bars[dataIndex].range) },
            },
          },
        },
        plugins: [
          {
            id: 'values',
            afterDatasetsDraw: ({ ctx, scales }) => {
              ctx.save();
              ctx.fillStyle = colors.text;
              ctx.font = `600 12px ${fontFamily}`;
              ctx.textBaseline = 'middle';
              bars.forEach(({ range }, index) => {
                const x = scales['x'].getPixelForValue(range[1]) + 6;
                ctx.fillText(formatRange(range), x, scales['y'].getPixelForValue(index));
              });
              ctx.restore();
            },
          },
        ],
      });
    });
    inject(DestroyRef).onDestroy(() => this.chart?.destroy());
  }
}
