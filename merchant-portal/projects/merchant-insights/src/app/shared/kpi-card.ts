import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'mi-kpi-card',
  imports: [DecimalPipe],
  template: `
    <h3>{{ label() }}</h3>
    <strong>{{ value() }}</strong>
    @let c = change();
    @if (c === null) {
      <p>No comparison</p>
    } @else {
      <p>{{ c < 0 ? '▼' : '▲' }} {{ (c < 0 ? -c : c) | number: '1.1-1' }}% vs previous</p>
    }
  `,
  styles: `:host { display: block; border: 1px solid #999; padding: 1rem; min-width: 10rem; }`,
})
export class KpiCard {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly change = input<number | null>(null);
}