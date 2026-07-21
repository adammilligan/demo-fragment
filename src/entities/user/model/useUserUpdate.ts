import { useAppDispatch } from '@/shared/lib/redux';

import { IStateUserSlice, updateUser } from './slices/user';

/**
 * Хук для обновление данных пользователя
 */
export const useUserUpdate = () => {
  const dispatch = useAppDispatch();

  /**
   * Обновление данных пользователя
   * @param data - данные которые нужно обновить
   */
  const update = (data?: Partial<IStateUserSlice>) => {
    if (data) dispatch(updateUser(data));
  };

  return { update };
};
