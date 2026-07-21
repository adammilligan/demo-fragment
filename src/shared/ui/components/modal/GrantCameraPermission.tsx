import { ModalAlert } from '@/shared/ui/components/modal/Alert';
import { ModalBaseActions } from '@/shared/ui/components/modal/BaseActions';

import { useCustomAlerts } from '@/shared/lib/alert';
import {
  handleMediaPermissionError,
  MediaPermissionsError,
  requestMediaPermissions
} from '@/shared/lib/mediaPermissions';

interface IProps {
  onClose: () => void;
  isOpen: boolean;
  setPermissionState: (permissionState: 'granted' | 'denied') => void;
}

/**
 * Модальное окно с запросом разрешения на камеру
 * @param root0 - пропсы компонента
 * @param root0.isOpen - состояние модального окна
 * @param root0.onClose - действие при отмене или закрытии
 * @param root0.setPermissionState - функция для установки состояния разрешения на камеру
 */
export const ModalGrantCameraPermission = ({
  onClose,
  isOpen,
  setPermissionState
}: IProps) => {
  const { showCustomAlert } = useCustomAlerts();
  /**
   * Запрос разрешения на камеру
   */
  const requestCameraPermission = async () => {
    requestMediaPermissions()
      .then(() => {
        setPermissionState('granted');
      })
      .catch((err: MediaPermissionsError) => {
        setPermissionState('denied');
        handleMediaPermissionError(err, showCustomAlert);
        onClose();
      });
  };

  /** Отрисовка кнопок действий для модального окна предупреждения */
  const renderAlertModalActions = () => (
    <ModalBaseActions
      primaryAction={{
        text: 'Запретить',
        onClick: onClose,
        props: { color: 'error' }
      }}
      secondaryAction={{
        text: 'Разрешить',
        onClick: requestCameraPermission
      }}
    />
  );

  return (
    <ModalAlert
      onClose={onClose}
      isOpen={isOpen}
      title='Актёр запрашивает доступ к камере'
      actions={renderAlertModalActions}
    />
  );
};
