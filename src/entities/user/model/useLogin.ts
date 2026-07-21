import { useUserUpdate } from '@/entities/user';

import { ISuccessLoginResponse } from './types/User';

/**
 * Хук для входа в систему
 */
export const useLogin = () => {
  const { update } = useUserUpdate();

  /**
   * Вход в систему
   * @param data - данные для входа
   */
  const login = (data?: ISuccessLoginResponse) => {
    if (data) {
      update({ auth: data.auth, data: data.user });
    }
  };

  return { login };
};
