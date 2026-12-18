import { Day } from './models';

export function totals(days: Day[]) {
  const sum = (pick: (d: Day) => number) => days.reduce((acc, d) => acc + pick(d), 0);
  const sales = sum(d => d.sales);
  const transactions = sum(d => d.transactions);
  return {
    sales,
    transactions,
    averageSale: transactions ? sales / transactions : 0,
    newCustomers: sum(d => d.newCustomers),
    returningCustomers: sum(d => d.returningCustomers),
  };
}

export const change = (now: number, before: number): number | null =>
  before ? ((now - before) / before) * 100 : null;

/** Splits the sales difference into 'number of sales' and 'sale size'. */
export function breakdown(current: Day[], previous: Day[]) {
  const now = totals(current), before = totals(previous);
  return {
    fromCount: (now.transactions - before.transactions) * before.averageSale,
    fromSize: (now.averageSale - before.averageSale) * now.transactions,
  };
}

export function byMonth(days: Day[]): Day[][] {
  const groups = new Map<string, Day[]>();
  for (const d of days) {
    const key = new Date(d.date).toISOString().slice(0, 7);
    groups.set(key, [...(groups.get(key) ?? []), d]);
  }
  return [...groups.values()];
}

export function bestDay(days: Day[]): { day: Day; share: number } | null {
  if (!days.length) return null;
  const day = days.reduce((a, b) => (b.sales > a.sales ? b : a));
  return { day, share: (day.sales / totals(days).sales) * 100 };
}