import { lazy } from 'react';

import { Outlet, RouteObject } from 'react-router-dom';

import { LoggedInUserComposition } from '../di/compositions/LoggedInUser';
import { sentryCreateBrowserRouter } from '../sentry';

const DirectorMainPage = lazy(() => import('@/pages/director/main'));
const NotFoundPage = lazy(() => import('@/pages/not-found'));

const routes: RouteObject[] = [
  {
    element: (
      <LoggedInUserComposition>
        <Outlet />
      </LoggedInUserComposition>
    ),
    children: [
      {
        path: '/',
        element: <DirectorMainPage />
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
];

export const directorRouter = sentryCreateBrowserRouter(routes);
