import { nanoid } from 'nanoid/non-secure';
import { useNavigate } from 'react-router-dom';

import { useAppDispatch } from '@/shared/lib/redux';

import { ROUTES } from '@/shared/constants';

import { resetUser } from '@/entities/user';

import { LOGOUT_EVENT } from '../constants/events';

/**
 * Функция для отправки события разлогина в другие вкладки
 */
export const triggerLogoutEvent = () => {
  localStorage.setItem(LOGOUT_EVENT, nanoid());
  localStorage.removeItem(LOGOUT_EVENT);
};

/**
 * Хук для выполнения действий при разлогине
 */
const useLogoutActions = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  /**
   * Выполняет разлогин
   */
  const makeLogout = () => {
    dispatch(resetUser());
    navigate(ROUTES.root);
  };

  return makeLogout;
};

/**
 * Хук разлогина
 */
export const useLogout = () => {
  const makeLogout = useLogoutActions();

  return (isShouldTriggerEvent?: boolean) => {
    makeLogout();

    if (isShouldTriggerEvent) triggerLogoutEvent();
  };
};
