/**
 * Логирование в режиме разработки
 * @param args - аргументы для логирования
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const devLog = (...args: any[]) => {
  if (import.meta.env.MODE === 'development') {
    // eslint-disable-next-line no-console
    console.log(...args);
  }
};
