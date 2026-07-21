import { IResponseUser } from '@/shared/types/responseInfo';

import { IUser } from './types/UserBase';

type TUserFullNameType = 'lastNameFirst' | 'firstNameFirst';

/**
 * Формирует полное имя пользователя в формате Фамилия Имя Отчество.
 * @param user - данные пользователя
 */
const formatNameWhenLastNameIsFirst = (user: IUser | IResponseUser) => {
  return user?.middle_name
    ? `${user.last_name} ${user.first_name} ${user.middle_name}`
    : `${user?.last_name} ${user?.first_name}`;
};

/**
 * Формирует полное имя пользователя в формате Имя Фамилия Отчество.
 * @param user - данные пользователя
 */
const formatNameWhenFirstNameIsFirst = (user: IUser | IResponseUser) => {
  return user?.middle_name
    ? `${user.first_name} ${user.middle_name} ${user.last_name}`
    : `${user?.first_name} ${user?.last_name}`;
};

/**
 * Полное имя пользователя
 * @param user - данные пользователя
 * @param type - порядок полного имени (по умолчанию 'ФИО')
 */
export const getUserFullName = (
  user: IUser | IResponseUser,
  type: TUserFullNameType = 'lastNameFirst'
) => {
  return type === 'firstNameFirst'
    ? formatNameWhenFirstNameIsFirst(user)
    : formatNameWhenLastNameIsFirst(user);
};
