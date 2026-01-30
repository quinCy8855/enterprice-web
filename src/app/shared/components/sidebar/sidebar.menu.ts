export type MenuItem = {
  label: string;
  icon: string;
  path: string;
  roles?: string[];
};

export const SIDEBAR_MENU: MenuItem[] = [
  { label: 'Home', icon: 'home', path: '/home' },
  { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
];
