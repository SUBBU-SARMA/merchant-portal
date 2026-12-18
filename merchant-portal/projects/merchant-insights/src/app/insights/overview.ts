import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, formatCurrency, formatNumber, getCurrencySymbol } from '@angular/common';
import { KpiCard } from '../shared/kpi-card';
import { change, totals, breakdown } from '../data/metrics';
import { ReportStore } from './report.store';
import { FiltersStore } from './filters.store';

@Component({
  selector: 'mi-overview',
  imports: [KpiCard, CurrencyPipe, DatePipe, DecimalPipe],
  template: `
    @if (vm(); as vm) {
      @if (vm.salesChange !== null) {
        <h2>Sales are {{ (vm.salesChange < 0 ? -vm.salesChange : vm.salesChange) | number: '1.1-1' }}%
          {{ vm.salesChange < 0 ? 'lower' : 'higher' }} than the same days of the previous {{ filters.period() }}.</h2>
        <p>From number of sales: {{ vm.why.fromCount | currency: filters.currency() }}.
           From sale size: {{ vm.why.fromSize | currency: filters.currency() }}.</p>
      }
      <div class="cards">
        @for (k of vm.kpis; track k.label) {
          <mi-kpi-card [label]="k.label" [value]="k.value" [change]="k.change" />
        }
      </div>
      <p><small>Data up to {{ vm.asOf | date: 'd MMM y' : 'UTC' }}. Today’s sales are added tomorrow.</small></p>
    }
  `,
  styles: `.cards { display: flex; flex-wrap: wrap; gap: 1rem; }`,
})
export class Overview {
  private readonly store = inject(ReportStore);
  protected readonly filters = inject(FiltersStore);

  protected readonly vm = computed(() => {
    const data = this.store.data();
    if (!data) return undefined;
    const now = totals(data.current), before = totals(data.previous);
    const code = this.filters.currency();
    const money = (v: number) => formatCurrency(v, 'en-US', getCurrencySymbol(code, 'narrow'), code);
    const count = (v: number) => formatNumber(v, 'en-US', '1.0-0');
    const kpi = (label: string, key: keyof typeof now, format: (v: number) => string) =>
      ({ label, value: format(now[key]), change: change(now[key], before[key]) });

    return {
      asOf: data.asOf,
      salesChange: change(now.sales, before.sales),
      why: breakdown(data.current, data.previous),
      kpis: [
        kpi('Sales', 'sales', money),
        kpi('Transactions', 'transactions', count),
        kpi('Average sale', 'averageSale', money),
        kpi('New customers', 'newCustomers', count),
        kpi('Returning customers', 'returningCustomers', count),
      ],
    };
  });
}