import { lazy } from 'react';

import { Outlet, RouteObject } from 'react-router-dom';

import { LoggedInUserComposition } from '../di/compositions/LoggedInUser';
import { sentryCreateBrowserRouter } from '../sentry';

const ActorMainPage = lazy(() => import('@/pages/actor/main'));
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
        element: <ActorMainPage />
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
];

export const actorRouter = sentryCreateBrowserRouter(routes);
