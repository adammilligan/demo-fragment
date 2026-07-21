import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  createMigrate,
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import { classifiersReducer } from '@/entities/classifiers';
import { profileToEditReducer, userReducer } from '@/entities/user';

import { migrations } from './migrations';

const persistConfig = {
  key: 'root',
  storage,
  version: 1,
  whitelist: ['user'],
  migrate: createMigrate(migrations, { debug: true })
};

const rootReducer = combineReducers({
  user: userReducer,
  classifiers: classifiersReducer,
  profileToEdit: profileToEditReducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

// При использовании Redux-Persist, необходимо специально игнорировать все типы действий, которые он отправляет
// https://redux-toolkit.js.org/usage/usage-guide#use-with-redux-persist
const ignoredActions = [FLUSH, PAUSE, PERSIST, PURGE, REGISTER];

export const setupStore = configureStore({
  reducer: persistedReducer,
  /**
   *
   * @param getDefaultMiddleware middleware по умолчанию
   */
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: { ignoredActions } }).prepend()
});

export const persistor = persistStore(setupStore);

export type State = ReturnType<typeof rootReducer>;
export type RootState = ReturnType<typeof setupStore.getState>;
export type AppDispatch = typeof setupStore.dispatch;
