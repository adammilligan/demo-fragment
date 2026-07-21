# demo-fragment

Урезанный фрагмент фронтенда для демонстрации архитектуры (Feature-Sliced Design): слои, бизнес-сущности, типизация, DI-композиции, роутинг и API-обёртка.

## Что включено

- Авторизация (welcome + sign-in)
- Главная страница актёра
- Главная страница режиссёра
- Сайдбар, layout, header
- Роуты / объекты роутов / выбор роутера по роли
- Redux + persist (user, classifiers)
- `apiWrapper` (apisauce) и interceptors для авторизованных запросов
- Entities: `user`, `castings`, `projects`, `notifications`, `classifiers`

Всё несвязанное с этими страницами (лишние pages/features/entities/shared UI) вырезано.

## Структура слоёв

```
src/
  app/        # entry, router, store, DI compositions, theme
  pages/      # страницы (actor/main, director/main, sign-in, welcome)
  widgets/    # sidebar, layouts, casting actions, header
  features/   # auth, create project action
  entities/   # бизнес-сущности и API
  shared/     # ui-kit, api wrapper, constants, types, lib
```

Роль пользователя берётся из `user.activity.id` (`actor` | `director`) — от неё зависит, какой роутер и главная страница подключаются.
