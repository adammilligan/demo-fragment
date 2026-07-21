import { ReactNode } from 'react';

import QueryParam from '../injections/QueryParam';

interface IProps {
  children: ReactNode;
}

/**
 * Композиция для страницы с неавторизованным пользователем
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 */
export const LoggedOutUserComposition = ({ children }: IProps) => {
  return <QueryParam>{children}</QueryParam>;
};
