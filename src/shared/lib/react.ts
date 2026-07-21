import { Context, createContext, useContext } from 'react';

/**
 * Хук для использования безопасного контекста
 * @param context Контекст
 */
export function useStrictContext<T>(context: Context<T | null>) {
  const value = useContext(context);
  if (value === null) throw new Error('Strict context not passed');
  return value as T;
}

/**
 * Создание безопасного контекста
 */
export function createStrictContext<T>() {
  return createContext<T | null>(null);
}
