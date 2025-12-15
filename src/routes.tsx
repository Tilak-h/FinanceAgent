import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Budgets from './pages/Budgets';
import Goals from './pages/Goals';
import Settings from './pages/Settings';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Dashboard',
    path: '/',
    element: <Dashboard />,
    visible: true,
  },
  {
    name: 'Expenses',
    path: '/expenses',
    element: <Expenses />,
    visible: true,
  },
  {
    name: 'Budgets',
    path: '/budgets',
    element: <Budgets />,
    visible: true,
  },
  {
    name: 'Goals',
    path: '/goals',
    element: <Goals />,
    visible: true,
  },
  {
    name: 'Settings',
    path: '/settings',
    element: <Settings />,
    visible: true,
  },
];

export default routes;
