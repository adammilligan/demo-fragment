import { create } from 'apisauce';

import { formatFormData } from '../lib/data';

// Настройки заголовков и базового url
export const apiWrapper = create({
  baseURL: `/api/v1/`,
  headers: {
    'Content-Type': 'application/json'
  },
  transformRequest: [
    (data, headers) => {
      // Если заголовок для форм даты есть, то применяем форматирование
      if (headers['Content-Type'] === 'multipart/form-data') {
        return formatFormData(data);
      }
      return JSON.stringify(data);
    }
  ]
});

export const API_URLS = {
  auth: {
    sign_in: 'auth/sign_in',
    reset_password: 'auth/reset_password'
  },
  bookmarks: {
    /**
     * Добавить кастинг в избранное
     * @param id - id кастинга
     */
    addCasting: (id: number) => `bookmarks/add_casting/${id}`,
    /**
     * Добавить юзера в избранное
     * @param id - id юзера
     */
    addUser: (id: number) => `bookmarks/add_user/${id}`,
    /**
     * Удалить кастинг из избранного
     * @param id - id кастинга
     */
    removeCasting: (id: number) => `bookmarks/remove_casting/${id}`,
    /**
     * Удалить юзера из избранного
     * @param id - id юзера
     */
    removeUser: (id: number) => `bookmarks/remove_user/${id}`,
    list: {
      users: 'bookmarks/users',
      castings: 'bookmarks/castings'
    }
  },
  castings: {
    /**
     * Создание кастинга
     * @param id - id проекта
     */
    create: (id: string) => `projects/${id}/castings`,
    /**
     * Завершить кастинг
     * @param id - id кастинга
     */
    complete: (id: number) => `castings/${id}/complete`,
    /**
     * Опубликовать кастинг
     * @param id - id проекта
     */
    publish: (id: number) => `castings/${id}/publish`,
    /**
     * Актер покидает кастинг
     * @param id - id кастинга
     */
    leave: (id: number) => `castings/${id}/leave`,
    classifiers: 'castings/classifiers',
    list: {
      all: 'castings',
      new: 'castings/recent',
      forInvitation: 'castings/for_invitation',
      for_select: 'castings/list_for_select',
      /**
       * Получение кастингов режиссера, на которые откликнулся пользователь
       * @param id - id Актера
       */
      responded: (id: string) => `castings/responded/${id}`
    },
    news: {
      /**
       * Получение и добавление новостей кастинга
       * @param castingId - ID кастинга
       */
      list: (castingId: number) => `castings/${castingId}/news`,
      item: {
        /**
         * Архивация новости
         * @param castingId - ID кастинга
         * @param newsId - ID новости
         */
        deactivate: (castingId: number, newsId: number) =>
          `castings/${castingId}/news/${newsId}/deactivate`
      }
    },
    responses: {
      /**
       * Откликнувшиеся на кастинг
       * @param id - id кастинга
       */
      list: (id: string): string => `castings/${id}/responses`,
      /**
       * Одобрить отклик
       * @param id - id отклика
       */
      approve: (id: number): string => `responses/${id}/approve`,
      /**
       * Отклонить отклик
       * @param id - id отклика
       */
      reject: (id: number): string => `responses/${id}/reject`,
      /**
       * Получить данные об отклике
       * @param id - id отклика
       */
      show: (id: number): string => `responses/${id}/`
    },
    /**
     * Откликнуться на кастинг
     * @param id - id кастинга
     */
    respond: (id: number) => `castings/${id}/respond`,
    roles: {
      list: 'casting_roles'
    },
    search: 'castings/search',
    /**
     * Данные кастинга
     * @param castingId - id кастинга
     */
    show: (castingId: number) => `castings/${castingId}`,
    /**
     * Редактирование кастинга
     * @param projectId - id проекта
     * @param castingId - id кастинга
     */
    edit: (projectId: number, castingId: number) =>
      `projects/${projectId}/castings/${castingId}`,
    /**
     * Копировать кастинг
     * @param projectId - id проекта
     * @param castingId - id кастинга
     */
    copy: (projectId: number, castingId: number) =>
      `projects/${projectId}/castings/${castingId}/copy`,
    /**
     * Удаление фотографий кастинга
     * @param castingId - id кастинга
     */
    destroyPhotos: (castingId: string) => `castings/${castingId}/destroy_photos`
  },
  cities: {
    list: 'cities',
    top: 'cities/top'
  },
  companies: {
    list: 'companies',
    /**
     * Данные компании
     * @param id Id компании
     */
    show: (id: string) => `companies/${id}`
  },
  documents: 'documents',
  excerpts: {
    list: 'excerpts'
  },
  filmmakers: {
    list: 'filmmakers',
    directors: 'filmmakers/directors',
    producers: 'filmmakers/producers',
    scriptwriters: 'filmmakers/scriptwriters'
  },
  invitations: {
    list: 'invitations',
    /**
     * Эндпоинт для действий с конкретным приглашением
     * @param id - id приглашения
     */
    show: (id: number) => `invitations/${id}`,
    /**
     * Принятие приглашения
     * @param id - id приглашения
     */
    accept: (id: number) => `invitations/${id}/accept`,
    /**
     * Отклонение приглашения
     * @param id - id приглашения
     */
    reject: (id: number) => `invitations/${id}/reject`
  },
  projects: {
    list: {
      all: 'projects',
      forInvitation: 'projects/for_invitation',
      for_select: 'projects/list_for_select'
    },
    /**
     * Завершить проект
     * @param id - id проекта
     */
    complete: (id: number) => `projects/${id}/complete`,
    categories: 'project_categories',
    /**
     * Опубликовать проект
     * @param id - id проекта
     */
    publish: (id: number) => `projects/${id}/publish`,
    /**
     * Данные проекта
     * @param id Id пользователя
     */
    show: (id: number) => `projects/${id}`,
    /**
     * Копирование проекта
     * @param id - id проекта
     */
    copy: (id: number) => `projects/${id}/copy`,
    top: 'projects/top'
  },
  registration: {
    classifiers: 'registration/classifiers',
    actor: {
      start: 'registration/actor_start',
      /**
       * Заполнение деталей профиля
       * @param id Id пользователя
       */
      accountDetails: (id: number) =>
        `registration/actor/account_details/${id}`,
      /**
       * Отправка кода подтверждения
       * @param userId id пользователя
       */
      confirmationCode: (userId: number) =>
        `registration/actor/confirmation_code/${userId}`,
      /**
       * Сохранение системного фото
       * @param userId id пользователя
       */
      systemPhoto: (userId: number) =>
        `registration/actor/system_photo/${userId}`
    },
    director: {
      start: 'registration/director_start',
      /**
       * Отправка кода подтверждения
       * @param userId id пользователя
       */
      confirmationCode: (userId: number) =>
        `registration/director/confirmation_code/${userId}`
    }
  },
  users: {
    /**
     * @param id - id пользователя
     */
    confirmationCode: (id: number) => `users/${id}/confirmation_code`,
    findSimilarities: 'users/find_similarities',
    item: {
      /**
       * Данные пользователя
       * @param id Id пользователя
       */
      show: (id: number) => `users/${id}`
    },
    /**
     * Настройка уведомлений
     * @param id - id пользователя
     */
    setupNotifications: (id: number) => `users/${id}/set_up_notifications`,
    /**
     * Настройки уведомлений
     * @param id - id пользователя
     */
    notificationSettings: (id: number) => `users/${id}/notification_settings`,
    /**
     * Сохранить системное фото
     * @param id - id пользователя
     */
    keepSystemPhoto: (id: number) => `users/${id}/keep_system_photo`,
    top: 'users/top',
    videos: {
      /**
       * Список видео пользователя
       * @param id Id пользователя
       */
      list: (id: number) => `users/${id}/videos_list`
    },
    photo: {
      /**
       * Список фотографий пользователя
       * @param id Id пользователя
       */
      list: (id: number) => `users/${id}/images_list`
    },
    media: {
      /**
       * Удаление картинки из галереи
       * @param userId - Id пользователя
       * @param mediaId - Id медиафайла
       */
      show: (userId: number, mediaId: number) =>
        `users/${userId}/destroy_media/${mediaId}`
    },
    search: 'users/search',
    /**
     * Обновление системного фото
     * @param id - id пользователя
     */
    setSystemPhoto: (id: number) => `users/${id}/set_system_photo`,
    responses: {
      /**
       * Получение информации об отклике в проекте, и также удаление отклика
       * @param id - Id отклика на проект (response_id)
       */
      show: (id: number) => `responses/${id}`
    },
    change_email: 'users/change_email',
    /**
     * Обновление почты
     * @param id - id пользователя
     */
    update_email: (id: number) => `users/${id}/update_email`,
    /**
     * Подтверждение почты
     * @param verify_code - проверочный код
     */
    confirm_email: 'users/verify_email'
  },
  videos: {
    item: {
      /**
       * Добавить видео в черновик
       * @param videoId Id видео
       */
      draft: (videoId: number) => `videos/${videoId}/draft_video`,
      /**
       * Опубликовать видео
       * @param videoId Id видео
       */
      publish: (videoId: number) => `videos/${videoId}/publicate_video`
    }
  },
  notifications: {
    list: 'notifications',
    unviewedCount: 'notifications/unviewed_count',
    /**
     * Подробные данные уведомления
     * @param id - id уведомления
     */
    show: (id: number) => `notifications/${id}`,
    viewAll: 'notifications/view_all'
  },
  responses: {
    list: 'responses'
  }
};
