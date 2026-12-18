export type Period = 'week' | 'month' | 'year';
export type Currency = 'EUR' | 'USD' | 'CAD';

export interface Query { storeId: string; period: Period; currency: Currency; offset: number; }

export interface Day {
  date: number; sales: number; transactions: number;
  newCustomers: number; returningCustomers: number;
}

export interface Report { current: Day[]; previous: Day[]; asOf: number; }