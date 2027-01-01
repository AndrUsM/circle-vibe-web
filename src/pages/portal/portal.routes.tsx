import { Navigate, type RouteObject } from 'react-router';

import { PortalPage } from './portal';

export const PORTAL_ROUTES: RouteObject[] = [
  {
    path: '*',
    element: <Navigate to="/portal" replace />,
  },
  {
    index: true,
    path: '',
    Component: PortalPage,
  },
];
