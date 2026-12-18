export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: 'dashboard' },
  { label: 'Insights', path: 'insights' },
  { label: 'Reports', path: 'reports' },
  { label: 'Financial activity', path: 'financial-activity' },
  { label: 'Statements / Invoices', path: 'statements' },
  { label: 'Messages', path: 'messages' },
  { label: 'My Business', path: 'my-business' },
];