import { lazy } from 'react';

import { Outlet } from 'react-router-dom';

import { ROUTES } from '@/shared/constants';

import { LoggedOutUserComposition } from '../di/compositions/LoggedOutUser';
import { sentryCreateBrowserRouter } from '../sentry';

const NotFoundPage = lazy(() => import('@/pages/not-found'));
const SignInPage = lazy(() => import('@/pages/sign-in'));
const WelcomePage = lazy(() => import('@/pages/welcome'));

export const authRouter = sentryCreateBrowserRouter([
  {
    element: (
      <LoggedOutUserComposition>
        <Outlet />
      </LoggedOutUserComposition>
    ),
    children: [
      {
        path: ROUTES.root,
        element: <WelcomePage />
      },
      {
        path: ROUTES.auth.sign_in,
        element: <SignInPage />
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
]);
