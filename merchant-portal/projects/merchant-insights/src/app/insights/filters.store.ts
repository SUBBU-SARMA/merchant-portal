import { Injectable, computed, signal } from '@angular/core';
import { Currency, Period, Query } from '../data/models';

@Injectable()
export class FiltersStore {
  readonly storeId = signal('all');
  readonly period = signal<Period>('week');
  readonly currency = signal<Currency>('EUR');
  readonly offset = signal(0); // 0 = current period, -1 = previous

  readonly query = computed<Query>(() => ({
    storeId: this.storeId(),
    period: this.period(),
    currency: this.currency(),
    offset: this.offset(),
  }));

  setPeriod(period: Period) {
    this.period.set(period);
    this.offset.set(0);
  }

  move(step: number) {
    this.offset.update(o => Math.min(0, o + step));
  }
}