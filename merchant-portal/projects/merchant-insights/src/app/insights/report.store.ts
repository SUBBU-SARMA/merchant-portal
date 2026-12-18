import { Injectable, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { InsightsApi } from '../data/insights-api';
import { FiltersStore } from './filters.store';

@Injectable()
export class ReportStore {
  private readonly api = inject(InsightsApi);
  private readonly filters = inject(FiltersStore);

  readonly report = rxResource({
    params: () => this.filters.query(),
    stream: ({ params }) => this.api.getReport(params),
  });

  readonly data = computed(() => (this.report.hasValue() ? this.report.value() : undefined));
}