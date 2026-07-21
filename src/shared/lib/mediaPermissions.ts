import { ICustomStylesNotistack } from './alert';

/**
 * Типы ошибок медиа разрешений
 */
export enum MediaPermissionsErrorType {
  /** Браузер не имеет разрешения на доступ к камере/микрофону */
  SystemPermissionDenied = 'SystemPermissionDenied',
  /** Пользователь запретил доступ к камере/микрофону */
  UserPermissionDenied = 'UserPermissionDenied',
  /** Камера используется другим приложением */
  CouldNotStartVideoSource = 'CouldNotStartVideoSource',
  /** Общая ошибка */
  Generic = 'Generic'
}

/**
 * Ошибка медиа разрешений
 */
export interface MediaPermissionsError {
  type: MediaPermissionsErrorType;
  name: string;
  message?: string;
}

/**
 * Запрос разрешений на камеру и микрофон
 * @param constraints - ограничения для медиа потока
 * @returns Promise с результатом запроса разрешений
 */
export const requestMediaPermissions = async (
  constraints: MediaStreamConstraints = { video: true, audio: true }
): Promise<boolean> => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia(constraints);

    // Останавливаем поток, так как нам нужны только разрешения
    stream.getTracks().forEach(track => track.stop());

    return true;
  } catch (error) {
    throw createMediaPermissionsError(error as Error);
  }
};

/**
 * Запрос разрешений только на аудио
 * @returns Promise с результатом запроса разрешений
 */
export const requestAudioPermissions = async (): Promise<boolean> => {
  return requestMediaPermissions({ audio: true });
};

/**
 * Запрос разрешений только на видео
 * @returns Promise с результатом запроса разрешений
 */
export const requestVideoPermissions = async (): Promise<boolean> => {
  return requestMediaPermissions({ video: true });
};

/**
 * Создание ошибки медиа разрешений на основе нативной ошибки
 * @param error - нативная ошибка
 * @returns Объект ошибки медиа разрешений
 */
const createMediaPermissionsError = (error: Error): MediaPermissionsError => {
  const errorName = error.name;
  const errorMessage = error.message;

  if (errorName === 'NotAllowedError') {
    return {
      type: MediaPermissionsErrorType.UserPermissionDenied,
      name: 'MediaPermissionsError',
      message: errorMessage
    };
  }

  if (errorName === 'NotFoundError') {
    return {
      type: MediaPermissionsErrorType.SystemPermissionDenied,
      name: 'MediaPermissionsError',
      message: errorMessage
    };
  }

  if (errorName === 'NotReadableError' || errorName === 'AbortError') {
    return {
      type: MediaPermissionsErrorType.CouldNotStartVideoSource,
      name: 'MediaPermissionsError',
      message: errorMessage
    };
  }

  return {
    type: MediaPermissionsErrorType.Generic,
    name: 'MediaPermissionsError',
    message: errorMessage
  };
};

/**
 * Проверка наличия медиа устройств
 */
export const checkMediaDevicesAvailable = async (): Promise<boolean> => {
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const hasVideoDevice = devices.some(device => device.kind === 'videoinput');
    const hasAudioDevice = devices.some(device => device.kind === 'audioinput');

    return hasVideoDevice && hasAudioDevice;
  } catch {
    return false;
  }
};

/**
 * Обработка ошибок медиа разрешений
 * @param err - ошибка медиа разрешений
 * @param showCustomAlert - функция показа алерта
 */
export const handleMediaPermissionError = (
  err: MediaPermissionsError,
  showCustomAlert: (message: string, styles?: ICustomStylesNotistack) => void
) => {
  const { type } = err;

  if (type === MediaPermissionsErrorType.SystemPermissionDenied) {
    showCustomAlert(
      'У браузера нет разрешения на доступ к камере или микрофону. Проверьте настройки браузера.',
      { severity: 'error' }
    );
  } else if (type === MediaPermissionsErrorType.UserPermissionDenied) {
    showCustomAlert(
      'Пользователь не разрешил приложению доступ к камере или микрофону',
      { severity: 'error' }
    );
  } else if (type === MediaPermissionsErrorType.CouldNotStartVideoSource) {
    showCustomAlert(
      'Камера используется другим приложением (Zoom, Skype) или вкладкой браузера (Google Meet, Messenger Video)',
      { severity: 'error' }
    );
  } else {
    showCustomAlert('Неизвестная ошибка', { severity: 'error' });
  }
};
