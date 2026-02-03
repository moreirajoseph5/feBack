import {NavItem} from './nav-item/nav-item';

export function navItems(): NavItem[] {
  const items: NavItem[] = [
    {
      navCap: 'Home',
    },
    {
      displayName: 'Dashboard',
      iconName: 'layout-dashboard',
      route: '/dashboard',
    },
  ];

  const rol = localStorage.getItem('rol');
  if (rol === 'ROLE_ADMIN') {
    items.push({
      displayName: 'Usuarios',
      iconName: 'users',
      route: '/ui-components/usuario',
    });
  }

  return items;
}
