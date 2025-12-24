import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import Budgets from './pages/Budgets';
import Goals from './pages/Goals';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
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
  {
    name: 'Login',
    path: '/login',
    element: <Login />,
    visible: false,
  },
  {
    name: 'Signup',
    path: '/signup',
    element: <Signup />,
    visible: false,
  },
  {
    name: 'Profile',
    path: '/profile',
    element: <Profile />,
    visible: false,
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <Admin />,
    visible: false,
  },
];

export default routes;
