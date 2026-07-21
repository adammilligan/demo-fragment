import { ReactNode, useEffect } from 'react';

import { useNavigate } from 'react-router-dom';

import { apiWrapper } from '@/shared/api/main';

import { ROUTES } from '@/shared/constants';

import { useAuth } from '@/entities/user';

import { useLogout } from '@/features/auth';

interface IProps {
  children: ReactNode;
}

/**
 * Обертка для добавление данных авторизации в запросы
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 */
export const LoggedInUserApiInterceptions = ({ children }: IProps) => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const logout = useLogout();

  useEffect(() => {
    apiWrapper.addMonitor(response => {
      if (!response.ok && response.status === 401) {
        logout(true);
      }
      if (!response.ok && response.status === 404) {
        navigate(ROUTES.not_found);
      }
    });

    apiWrapper.addRequestTransform(request => {
      request.headers = { ...request.headers, ...auth };
    });
  }, [auth]);

  return children;
};
