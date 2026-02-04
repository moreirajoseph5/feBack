import {NavItem} from './nav-item/nav-item';

export function navItems(): NavItem[] {
  const items: NavItem[] = [
    {
      navCap: 'Home',
    },
    {
      displayName: 'Upload',
      iconName: 'layout-dashboard',
      route: '/upload',
    },
  ];

  const rol = localStorage.getItem('rol');
  if (rol === 'ROLE_ADMIN') {
    items.push({
      displayName: 'Process',
      iconName: 'users',
      route: '/process',
    });
  }

  return items;
}
