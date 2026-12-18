import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { InsightsApi } from '../data/insights-api';
import { breakdown, change } from '../data/metrics';
import { Day, Report } from '../data/models';
import { FiltersStore } from './filters.store';
import { ReportStore } from './report.store';
import { InsightsPage } from './insights-page';

const day = (sales: number, transactions: number): Day =>
  ({ date: 0, sales, transactions, newCustomers: 0, returningCustomers: 0 });

function render(response: Observable<Report>) {
  TestBed.configureTestingModule({
    imports: [InsightsPage],
    providers: [
      provideRouter([]),
      FiltersStore,
      ReportStore,
      { provide: InsightsApi, useValue: { getReport: () => response } },
    ],
  });
  return TestBed.createComponent(InsightsPage);
}

describe('metrics', () => {
  it('handles a zero baseline', () => expect(change(10, 0)).toBeNull());

  it('breakdown adds up to the sales difference', () => {
    const r = breakdown([day(90, 6)], [day(100, 5)]);
    expect(r.fromCount + r.fromSize).toBeCloseTo(-10);
  });
});

describe('FiltersStore', () => {
  it('never moves into the future and resets on period change', () => {
    const store = new FiltersStore();
    store.move(1);
    expect(store.offset()).toBe(0);
    store.move(-1);
    store.setPeriod('month');
    expect(store.offset()).toBe(0);
  });
});

describe('InsightsPage states', () => {
  it('shows loading', () => {
    const fixture = render(NEVER);
    fixture.detectChanges(); // whenStable() would never resolve here
    expect(fixture.nativeElement.textContent).toContain('Loading');
  });

  it('shows empty', async () => {
    const fixture = render(of({ current: [], previous: [], asOf: 0 }));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('No sales');
  });

  it('shows error', async () => {
    const fixture = render(throwError(() => new Error('x')));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role=alert]')).not.toBeNull();
  });
});