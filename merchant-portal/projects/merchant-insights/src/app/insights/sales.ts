import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe, formatDate } from '@angular/common';
import { TrendChart } from '../shared/trend-chart';
import { bestDay, byMonth, totals } from '../data/metrics';
import { Day } from '../data/models';
import { ReportStore } from './report.store';
import { FiltersStore } from './filters.store';

type Metric = 'sales' | 'transactions' | 'averageSale';

@Component({
  selector: 'mi-sales',
  imports: [TrendChart, DatePipe, DecimalPipe],
  template: `
    <h2>Sales trend</h2>
    @for (m of metrics; track m.id) {
      <button [attr.aria-pressed]="metric() === m.id" (click)="metric.set(m.id)">{{ m.label }}</button>
    }
    @if (chart(); as c) {
      <mi-trend-chart [labels]="c.labels" [current]="c.current" [previous]="c.previous" />
    }
    @if (best(); as b) {
      <aside>
        <h3>Worth knowing</h3>
        <p>Your best day was {{ b.day.date | date: 'EEEE d MMM' : 'UTC' }},
           with {{ b.share | number: '1.0-0' }}% of this period’s sales.</p>
      </aside>
    }
  `,
})
export class Sales {
  private readonly store = inject(ReportStore);
  private readonly filters = inject(FiltersStore);

  protected readonly metrics: { id: Metric; label: string }[] = [
    { id: 'sales', label: 'Sales' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'averageSale', label: 'Average sale' },
  ];
  protected readonly metric = signal<Metric>('sales');

  protected readonly chart = computed(() => {
    const data = this.store.data();
    if (!data) return undefined;
    const yearly = this.filters.period() === 'year';
    const group = (days: Day[]) => (yearly ? byMonth(days) : days.map(d => [d]));
    const value = (days: Day[]) => Math.round(totals(days)[this.metric()] * 100) / 100;
    const current = group(data.current);
    return {
      labels: current.map(g => formatDate(g[0].date, yearly ? 'MMM' : 'd MMM', 'en-US', 'UTC')),
      current: current.map(value),
      previous: group(data.previous).map(value),
    };
  });

  protected readonly best = computed(() => bestDay(this.store.data()?.current ?? []));
}