import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'mi-trend-chart',
  template: `
    <svg viewBox="0 0 600 200" aria-hidden="true">
      <polyline class="previous" [attr.points]="previousPoints()" />
      <polyline class="current" [attr.points]="currentPoints()" />
    </svg>
    <p>Solid: this period. Dashed: previous period.</p>
    <table class="sr-only">
      <caption>Trend values</caption>
      <tr><th>Point</th><th>This period</th><th>Previous</th></tr>
      @for (label of labels(); track $index) {
        <tr><td>{{ label }}</td><td>{{ current()[$index] }}</td><td>{{ previous()[$index] }}</td></tr>
      }
    </table>
  `,
  styles: `
    svg { width: 100%; overflow: visible; }
    polyline { fill: none; stroke-width: 3; stroke-linecap: round; }
    .current { stroke: #111; }
    .previous { stroke: #999; stroke-dasharray: 6; }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  `,
})
export class TrendChart {
  readonly labels = input.required<string[]>();
  readonly current = input.required<number[]>();
  readonly previous = input.required<number[]>();

  private readonly max = computed(() => Math.max(1, ...this.current(), ...this.previous()));
  protected readonly currentPoints = computed(() => this.toPoints(this.current()));
  protected readonly previousPoints = computed(() => this.toPoints(this.previous()));

  private toPoints(values: number[]): string {
    const step = 600 / Math.max(1, this.current().length - 1);
    return values.map((v, i) => `${i * step},${200 - (v / this.max()) * 200}`).join(' ');
  }
}