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

## Структура слоёв

```
src/
  app/        # bootstrap, router, store, DI compositions
  pages/      # страницы (actor/main, director/main, sign-in, welcome)
  widgets/    # sidebar, layouts, casting actions, header
  features/   # auth, create project action
  entities/   # бизнес-сущности и API
  shared/     # ui-kit, api wrapper, constants, types, lib
```

## Запуск

```bash
yarn install
cp .env.example .env   # укажите VITE_API_URL
yarn dev
```

После входа роль берётся из `user.activity.id` (`actor` | `director`) и подключается соответствующий роутер с главной страницей.
