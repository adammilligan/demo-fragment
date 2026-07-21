import { useState } from 'react';

import { Button, SxProps, Theme, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import { ModalAlert } from '@/shared/ui/components/modal/Alert';
import { ModalBaseActions } from '@/shared/ui/components/modal/BaseActions';

import { useAppSelector } from '@/shared/lib/redux';

import { ACTOR_ROUTES, DIRECTOR_ROUTES } from '@/shared/constants';

interface IProps {
  buttonSx?: SxProps<Theme>;
}

/**
 * Создание нового проекта
 * @param root0 - пропсы
 * @param root0.buttonSx - стили для кнопки
 */
export const CreateProjectAction = ({ buttonSx }: IProps) => {
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const { company } = useAppSelector(state => state.user.data);
  const navigate = useNavigate();

  /**
   * Обработка клика на кнопку создания проекта
   * @param e - событие клика
   */
  const handleClick = (e: React.MouseEvent) => {
    // Если не все данные заполнены, то открываем модальное окно
    if (!company?.contact_email || !company?.contact_phone || !company?.name) {
      e.preventDefault();
      setIsAlertModalOpen(true);
    }
  };

  /**
   * Отрисовка действий для модального окна предупреждения
   */
  const renderAlertModalActions = () => (
    <ModalBaseActions
      primaryAction={{
        text: 'Отмена',
        /**
         * Закрытие модального окна
         */
        onClick: () => {
          if (isAlertModalOpen) setIsAlertModalOpen(false);
        }
      }}
      secondaryAction={{
        text: 'Перейти к профилю',
        /**
         * Переход на страницу профиля
         */
        onClick: () => navigate(ACTOR_ROUTES.profile.index.route)
      }}
    />
  );
  return (
    <>
      <Link to={DIRECTOR_ROUTES.projects.new_project} onClick={handleClick}>
        <Button
          color='secondary'
          variant='contained'
          sx={{ width: '234px', height: '38px', ...buttonSx }}
        >
          <Typography fontWeight={500}>Создать проект</Typography>
        </Button>
      </Link>
      <ModalAlert
        onClose={() => setIsAlertModalOpen(false)}
        isOpen={isAlertModalOpen}
        title='Для начала работы над проектом необходимо заполнить профиль'
        description='Пожалуйста, укажите недостающие данные'
        actions={renderAlertModalActions}
      />
    </>
  );
};
