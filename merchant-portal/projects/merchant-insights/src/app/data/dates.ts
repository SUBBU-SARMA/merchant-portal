import { Period } from './models';

export const DAY = 86_400_000;
export const TODAY = Date.UTC(2026, 10, 20); // fixed 'today' for the prototype

export function periodStart(period: Period, offset: number): number {
  const t = new Date(TODAY);
  const y = t.getUTCFullYear(), m = t.getUTCMonth(), d = t.getUTCDate();
  if (period === 'week') return Date.UTC(y, m, d - t.getUTCDay() + offset * 7);
  if (period === 'month') return Date.UTC(y, m + offset, 1);
  return Date.UTC(y + offset, 0, 1);
}