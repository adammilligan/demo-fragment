/**
 * Хендлер отправки запроса и изменения стейта загрузки
 * @param sendRequest Реквест или массив реквестов
 * @param setIsLoading Колбэк для обработки загрузки
 */
export const loadingHandler = async (
  sendRequest: (() => Promise<void>) | (() => Promise<void>)[],
  setIsLoading: (b: boolean) => void
): Promise<void> => {
  setIsLoading(true);

  try {
    if (Array.isArray(sendRequest)) {
      await Promise.all(sendRequest.map(request => request()));
    } else {
      await sendRequest();
    }
  } finally {
    setIsLoading(false);
  }
};
