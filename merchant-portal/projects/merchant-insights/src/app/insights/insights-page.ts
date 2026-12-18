import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FiltersStore } from './filters.store';
import { ReportStore } from './report.store';
import { periodStart } from '../data/dates';
import { Currency } from '../data/models';

@Component({
  selector: 'mi-insights-page',
  imports: [DatePipe, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <h1>Insights</h1>
    <div class="filters">
      <button aria-label="Previous period" (click)="filters.move(-1)">&lt;</button>
      <span>From {{ start() | date: 'd MMM y' : 'UTC' }}</span>
      <button aria-label="Next period" [disabled]="filters.offset() === 0" (click)="filters.move(1)">&gt;</button>

      <label>Store
        <select #store (change)="filters.storeId.set(store.value)">
          <option value="all">All stores</option>
          <option value="high-street">High Street</option>
          <option value="station">Station</option>
          <option value="new">New store (empty demo)</option>
          <option value="error">Broken store (error demo)</option>
        </select>
      </label>

      @for (p of periods; track p) {
        <button [attr.aria-pressed]="filters.period() === p" (click)="filters.setPeriod(p)">{{ p }}</button>
      }

      <label>Currency
        <select #cur (change)="setCurrency(cur.value)">
          <option>EUR</option><option>USD</option><option>CAD</option>
        </select>
      </label>
    </div>

    <nav>
      <a routerLink="overview" routerLinkActive="active">Overview</a>
      <a routerLink="sales" routerLinkActive="active">Sales</a>
    </nav>

    @if (store_.report.isLoading()) {
      <p role="status">Loading insights…</p>
    } @else if (store_.report.error()) {
      <div role="alert">
        <p>We couldn’t load your insights.</p>
        <button (click)="store_.report.reload()">Try again</button>
      </div>
    } @else if (isEmpty()) {
      <p>No sales for this store and period.</p>
    } @else {
      <router-outlet />
    }
  `,
  styles: `
    .filters, nav { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; margin-bottom: 1rem; }
    [aria-pressed='true'], .active { font-weight: 700; text-decoration: underline; }
  `,
})
export class InsightsPage {
  protected readonly filters = inject(FiltersStore);
  protected readonly store_ = inject(ReportStore);
  protected readonly periods = ['week', 'month', 'year'] as const;
  protected readonly start = computed(() => periodStart(this.filters.period(), this.filters.offset()));
  protected readonly isEmpty = computed(() => this.store_.data()?.current.length === 0);

  protected setCurrency(value: string) {
    this.filters.currency.set(value as Currency);
  }
}