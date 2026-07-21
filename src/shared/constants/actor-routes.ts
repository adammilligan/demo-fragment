export const ACTOR_ROUTES = {
  events: {
    index: {
      route: '/events',
      tabs: {
        projects: {
          route: 'projects'
        },
        castings: {
          route: 'castings'
        }
      }
    },
    companies: {
      /**
       * Перейти на страницу проектов и кастингов компании
       * @param id - id компании
       */
      show: (id: string) => `/events/companies/${id}`
    },
    projects: {
      /**
       * Перейти на страницу проекта
       * @param id - id проекта
       */
      show: (id: number) => `/events/projects/${id}`
    },
    castings: {
      /**
       * Перейти на страницу кастинга
       * @param projectId - id проекта
       * @param castingId - id кастинга
       */
      show: (projectId: number, castingId: number) =>
        `/events/projects/${projectId}/castings/${castingId}`
    }
  },
  profile: {
    index: {
      route: '/profile',
      tabs: {
        main: { route: 'main' },
        appearance: { route: 'appearance' },
        experience: { route: 'experience' },
        gallery: {
          route: 'gallery',
          tabs: { photo: { route: 'photo' }, video: { route: 'video' } }
        }
      }
    },
    choose_excerpt: {
      index: '/profile/choose-excerpt',
      record_video_reading: {
        index: '/profile/choose-excerpt/record-video-reading',
        prompter_settings:
          '/profile/choose-excerpt/record-video-reading/prompter-settings'
      }
    }
  },
  responses: {
    index: '/responses'
  }
} as const;
