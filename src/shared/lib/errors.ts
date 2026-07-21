import { useEffect } from 'react';

import { ApiErrorResponse } from 'apisauce';

import { useCustomAlerts } from '@/shared/lib/alert';

import {
  IErrorResponseData,
  IErrorWithStatusCode,
  isMainError,
  TModelErrorResponseData
} from '../types/error';

type UserError = Error | IErrorWithStatusCode;

/**
 * Обработка основной ошибки
 * @param errorsData Данные ошибки
 */
export const _handleMainError = (errorsData: IErrorResponseData) => {
  let errors = ['Неизвестная ошибка'];

  if (errorsData.errors) errors = errorsData.errors;

  return errors;
};

/**
 * Обработка ошибки модели
 * @param errorsData Данные ошибки
 * @param modelKey Ключ модели
 */
export const _handleModelError = <MValue>(
  errorsData: TModelErrorResponseData<MValue>,
  modelKey: string
) => {
  const modelErrors = errorsData[modelKey];
  return modelErrors && modelErrors.errors ? modelErrors.errors : null;
};

interface IHandleErrorsReturn<MValue> {
  mainErrors: string[];
  mainError: string;
  modelErrors: MValue | null;
}

/**
 * Обработка ошибок
 * @param root0 Ответ сервера
 * @param root0.data Данные ошибок
 * @param modelKey Ключ модели
 */
export const handleErrors = <MValue>(
  {
    data
  }: ApiErrorResponse<IErrorResponseData | TModelErrorResponseData<MValue>>,
  modelKey?: string
): IHandleErrorsReturn<MValue> => {
  const errors: IHandleErrorsReturn<MValue> = {
    mainErrors: ['Неизвестная ошибка'],
    mainError: 'Неизвестная ошибка',
    modelErrors: null
  };

  if (!data) return errors;

  if (data) {
    if (modelKey && !isMainError<MValue>(data)) {
      errors.modelErrors = _handleModelError(data, modelKey);
    } else {
      errors.mainErrors = _handleMainError(data);
    }
  }

  return { ...errors, mainError: errors.mainErrors.join(' ') };
};

/**
 * Эффект для отображения ошибки
 * @param error Ошибка
 */
export const useErrorEffect = (error: Error | null) => {
  const { showCustomAlert } = useCustomAlerts();

  useEffect(() => {
    if (error) {
      showCustomAlert(error.message, {
        severity: 'error'
      });
    }
  }, [error]);
};

/**
 * Хук, который при загрузке данных пользователя показывает синий алерт при 403
 * @param error - ошибка
 */
export const useUserErrorEffect = (error: UserError | null) => {
  const { showCustomAlert } = useCustomAlerts();

  useEffect(() => {
    if (!error) {
      return;
    }

    const isForbiddenError = 'statusCode' in error && error.statusCode === 403;
    if (isForbiddenError) {
      showCustomAlert(error.message, { severity: 'info' });
      return;
    }

    showCustomAlert(error.message, { severity: 'error' });
  }, [error, showCustomAlert]);
};

/**
 * TODO: переделать обработчик по модели,чтобы он проверял ошибки на любом уровне вложенности
 */
/**
 * Обработчик ошибок для добавления фотографий
 * @param response - вернувшиеся данные
 */
export const imageErrorHandler = (
  response: ApiErrorResponse<IErrorResponseData>
) => {
  const { mainError, modelErrors } = handleErrors<{
    images: {
      item: [string];
    };
  }>(response, 'user');

  const imageError = modelErrors?.images.item;

  if (imageError) {
    throw new Error(imageError[0]);
  }

  throw new Error(mainError);
};
