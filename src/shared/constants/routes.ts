export const ROUTES = {
  auth: {
    actor_registration: `/auth/actor-registration`,
    director_registration: `/auth/director-registration`,
    sign_in: '/auth/sign-in',
    password_recovery: '/auth/password-recovery'
  },
  favorites: '/favorites',
  settings: '/settings',
  support: '/support',
  notifications: '/notifications',
  not_found: '/not-found',
  root: '/',
  change_email: '/change-email'
} as const;
