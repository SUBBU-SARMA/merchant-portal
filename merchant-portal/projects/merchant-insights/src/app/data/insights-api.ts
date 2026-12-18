import { Injectable } from '@angular/core';
import { Observable, delay, of, switchMap, throwError, timer } from 'rxjs';
import { DAY, TODAY, periodStart } from './dates';
import { Day, Query, Report } from './models';

export abstract class InsightsApi {
  abstract getReport(query: Query): Observable<Report>;
}

const STORES: Record<string, number[]> = { all: [1, 2], 'high-street': [1], station: [2], new: [] };
const RATE = { EUR: 1, USD: 1.08, CAD: 1.5 }; // illustrative rates
const DATA_START = Date.UTC(2025, 0, 1);

const noise = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

function makeDay(date: number, seeds: number[], rate: number): Day {
  const day: Day = { date, sales: 0, transactions: 0, newCustomers: 0, returningCustomers: 0 };
  for (const seed of seeds) {
    const n = date / DAY + seed * 1000;
    const tx = Math.round(100 + noise(n) * 120);
    day.transactions += tx;
    day.sales += tx * (18 + noise(n * 7) * 8) * rate;
    day.newCustomers += Math.round(tx * (0.25 + noise(n * 3) * 0.1));
    day.returningCustomers += Math.round(tx * (0.5 + noise(n * 5) * 0.1));
  }
  return day;
}

function range(from: number, to: number, seeds: number[], rate: number): Day[] {
  const days: Day[] = [];
  for (let d = Math.max(from, DATA_START); d < to && seeds.length; d += DAY) {
    days.push(makeDay(d, seeds, rate));
  }
  return days;
}

@Injectable()
export class MockInsightsApi extends InsightsApi {
  getReport({ storeId, period, currency, offset }: Query): Observable<Report> {
    if (storeId === 'error') {
      return timer(400).pipe(switchMap(() => throwError(() => new Error('Mock failure'))));
    }
    const seeds = STORES[storeId] ?? [];
    const start = periodStart(period, offset);
    const end = Math.min(periodStart(period, offset + 1), TODAY); // exclude today
    const prevStart = periodStart(period, offset - 1);
    const prevEnd = Math.min(start, prevStart + (end - start)); // same elapsed days

    return of({
      current: range(start, end, seeds, RATE[currency]),
      previous: range(prevStart, prevEnd, seeds, RATE[currency]),
      asOf: TODAY - DAY,
    }).pipe(delay(400));
  }
}