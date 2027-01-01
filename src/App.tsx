import { createBrowserRouter, Outlet } from 'react-router';

import { PUBLIC_ROUTES } from './pages/public/public.routes';
import { AnimatedOverlay } from './shared/components/animated-overlay/animated-overlay';

import './App.css';
import './shared/styles/index.scss';
import { PORTAL_ROUTES } from './pages/portal/portal.routes';

const RootLayout = () => {
  return (
    <div className="app-page">
      <AnimatedOverlay />
      <Outlet />
    </div>
  );
};

export const ROOT_ROUTE = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: PUBLIC_ROUTES
  },
  {
    path: '/portal',
    Component: RootLayout,
    children: PORTAL_ROUTES
  }
]);

export default ROOT_ROUTE;
