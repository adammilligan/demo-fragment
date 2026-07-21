import { alpha, ListItem, Typography, useTheme } from '@mui/material';
import { NavLink, useNavigate } from 'react-router-dom';

import { ROUTES } from '@/shared/constants';

import {
  NotificationsBadge,
  useGetUnviewedNotifications
} from '@/entities/notifications';

import { INavItem } from '../model/types';

const ICON_SIZE = 24;

/**
 * Элемент навгиации меню
 * @param root0 Пропсы
 * @param root0.Icon Иконка кнопки
 * @param root0.path Путь для перехода
 * @param root0.isFillIcon Красим ли иконку через fill или через stroke
 * @param root0.label Текст элемента
 * @param root0.isExpanded Расширен ли сайдбар
 */
export const NavItem = ({
  Icon,
  path,
  isFillIcon,
  label,
  isExpanded
}: INavItem) => {
  const { palette } = useTheme();

  const navigate = useNavigate();

  const isNotifications = path === ROUTES.notifications;

  // TODO: Сейчас запрос за уведомлениями делается при переключении каждой страницы в сайдбаре,
  // чтобы получать обновленное количество уведомлений. Когда получение уведомлений будет через вебсокеты - поправить
  const { unviewedNotificationsCount } = useGetUnviewedNotifications();

  /**
   * Получение стилей иконки
   * @param isActive Активен ли раздел
   */
  const getStyle = (isActive: boolean) => {
    const color = isActive ? 'url(#icon-gradient)' : palette.common.white;
    const key = isFillIcon ? 'fill' : 'stroke';

    return {
      [key]: color,
      width: ICON_SIZE,
      height: ICON_SIZE,
      minWidth: ICON_SIZE,
      minHeight: ICON_SIZE,
      transition: 'all 0.3s ease-in-out'
    };
  };

  /**
   * Событие при клике на ссылку
   * @param e - событие браузера
   */
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <NavLink
      to={path}
      onClick={handleClick}
      style={{
        textDecoration: 'none',
        width: '100%'
      }}
    >
      {({ isActive }) => (
        <ListItem
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            padding: '8px 12px',
            transition: 'all 0.3s ease-in-out',
            margin: '0 8px',
            width: 'calc(100% - 16px)',
            borderRadius: 2,
            '&:hover': {
              backgroundColor: alpha(palette.common.white, 0.12)
            },
            position: 'relative'
          }}
        >
          {/* Маска с градиентом, для применения градиента как фона у SVG */}
          <svg width='0' height='0'>
            <defs>
              <radialGradient
                id='icon-gradient'
                cx='0'
                cy='0'
                r='1'
                gradientUnits='userSpaceOnUse'
                gradientTransform='translate(21.2593 -5.18449) rotate(118.85) scale(36.5035 81.092)'
              >
                <stop stopColor={palette.secondary.light} />
                <stop offset='0.32' stopColor={palette.secondary.main} />
                <stop offset='1' stopColor={palette.secondary.dark} />
              </radialGradient>
            </defs>
          </svg>
          {isNotifications ? (
            <NotificationsBadge count={unviewedNotificationsCount}>
              <Icon style={getStyle(isActive)} />
            </NotificationsBadge>
          ) : (
            <Icon style={getStyle(isActive)} />
          )}
          {isExpanded && (
            <Typography
              variant='subtitle1'
              sx={{
                textWrap: 'nowrap',
                overflow: 'hidden',
                background: isActive
                  ? `radial-gradient(572.63% 182.49% at 96.25% -35.94%,
                    ${palette.secondary.light} 0%,
                    ${palette.secondary.main} 31.999999284744263%,
                    ${palette.secondary.dark} 100%)`
                  : 'none',
                WebkitBackgroundClip: isActive ? 'text' : 'none',
                WebkitTextFillColor: isActive
                  ? 'transparent'
                  : palette.common.white,
                opacity: 0,
                animation: isExpanded
                  ? 'fadeIn 0.3s ease-in-out forwards'
                  : 'none',
                '@keyframes fadeIn': {
                  from: { opacity: 0 },
                  to: { opacity: 1 }
                },
                textDecoration: 'none',
                textAlign: 'left',
                position: 'absolute',
                left: '64px',
                right: '20px'
              }}
            >
              {label}
            </Typography>
          )}
        </ListItem>
      )}
    </NavLink>
  );
};
