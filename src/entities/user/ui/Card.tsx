import React, { ReactNode, useState } from 'react';

import {
  alpha,
  Box,
  Card,
  CardContent,
  Stack,
  SxProps,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { Link } from 'react-router-dom';

import { FavoriteHeartButton } from '@/shared/ui/components/button/FavoriteHeart';

import VerifiedIcon from '@/shared/ui/icons/Verified.svg';

import { useCustomAlerts } from '@/shared/lib/alert';
import { getAgeDeclension } from '@/shared/lib/plural';

import { DIRECTOR_ROUTES } from '@/shared/constants';

import {
  useBookmarkFavoriteUserMutation,
  UserAvatarWithPlaceholder
} from '@/entities/user';

interface IUserCardBase {
  system_photo_attached: boolean;
  id: number;
  first_name: string;
  last_name: string;
  age: number | null;
  gender: string | null;
  photo: string | null;
  visible: boolean;
  bookmarked: boolean;
}

interface IProps<T extends IUserCardBase> {
  user: T;
  sx?: SxProps<Theme>;
  avatarSx?: SxProps<Theme>;
  bottomContent?: () => ReactNode;
  link?: string;
  additionalInfo?: string;
}

/**
 * Карточка пользователя
 * @param props - Пропсы компонента.
 * @param props.user - Данные пользователя.
 * @param props.bottomContent - слот контента нижней части карточки
 * @param props.sx - стили карточки
 * @param props.avatarSx - стили аватарки
 * @param props.link - ссылка для перехода по клику на карточке
 * @param props.additionalInfo - дополнительная информация
 */
export const UsersCard = <T extends IUserCardBase>({
  user,
  bottomContent,
  sx,
  avatarSx,
  link,
  additionalInfo
}: IProps<T>) => {
  const [isBookmarked, setIsBookmarked] = useState<boolean>(user.bookmarked);

  const { shape, shadows, palette } = useTheme();
  const { mutate: mutateBookmarkUser, isPending: isLoadingBookmarkUser } =
    useBookmarkFavoriteUserMutation();

  const { showCustomAlert } = useCustomAlerts();

  const actorLink = link
    ? link
    : DIRECTOR_ROUTES.actors.show.route(Number(user.id));

  /**
   * Событие клика по карточке(если профиль закрыт отменяем редирект и показываем подсказку)
   * @param e - событие браузера
   */
  const handleCardClick = (e: React.MouseEvent) => {
    if (!user.visible) {
      e.preventDefault();
      showCustomAlert('Профиль актёра закрыт', { severity: 'info' });
    }
  };

  /**
   * Рендер блока информации в нижней части карточки
   * @param info - информация
   */
  const renderCardInfo = (info: string) => (
    <CardContent
      sx={{
        position: 'absolute',
        bottom: 54,
        left: 0,
        zIndex: 2,
        color: 'common.white',
        backgroundColor: alpha(palette.primary.main, 0.4),
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        width: '100%',
        height: 'auto',
        padding: '8px 12px',
        paddingBottom: '8px',
        borderRadius: shape.borderL,
        '&:last-child': { paddingBottom: '8px' }
      }}
    >
      <Typography
        variant='chip/label'
        sx={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          lineHeight: 1.2,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'normal',
          wordBreak: 'break-word'
        }}
      >
        {info}
      </Typography>
    </CardContent>
  );

  return (
    <Card
      sx={{
        maxWidth: 250,
        height: 314,
        p: 0,
        position: 'relative',
        ':hover': {
          // TODO: Уточнить у дизайнеров нужна ли тут тень для всех карточек, пока в дизайне вижу её только у избранных
          boxShadow: shadows[8]
        },
        ...sx
      }}
    >
      <Link
        to={user.visible ? actorLink : '#'}
        style={{ textDecoration: 'none' }}
        onClick={handleCardClick}
      >
        <UserAvatarWithPlaceholder
          photo={user?.photo || ''}
          gender={user.gender}
          styles={{
            maxHeight: 397,
            borderRadius: shape.borderL,
            ...avatarSx
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '30%',
            /**
             * Фон с градиентом, использующий тему Material-UI
             * @param theme - Тема Material-UI
             */
            background: theme =>
              `linear-gradient(to bottom, ${alpha(theme.palette.common.black, 0.5)}, transparent)`,
            zIndex: 1
          }}
        />

        <FavoriteHeartButton
          isBookmarked={isBookmarked}
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            mutateBookmarkUser(
              {
                id: Number(user.id),
                action: isBookmarked ? 'remove' : 'add'
              },
              {
                /**
                 * Выполнится после успешной мутации
                 */
                onSuccess: () => {
                  setIsBookmarked(!isBookmarked);
                }
              }
            );
          }}
          isLoading={isLoadingBookmarkUser}
        />

        <CardContent
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 2,
            color: 'common.white',
            maxWidth: '80%'
          }}
        >
          <Stack>
            <Stack flexWrap='wrap' direction='row' alignItems='center' gap={1}>
              <Typography variant='h7' color='common.white' fontWeight={600}>
                {user.first_name}
              </Typography>
              <Typography
                variant='h7'
                color='common.white'
                fontWeight={600}
                noWrap
              >
                {user.last_name}
                {user.system_photo_attached && (
                  <VerifiedIcon
                    style={{
                      minWidth: 24,
                      minHeight: 24,
                      marginLeft: 4,
                      marginBottom: -6
                    }}
                  />
                )}
              </Typography>
            </Stack>

            <Typography variant='body/montserrat/12' color='common.white'>
              {user.age && getAgeDeclension(user.age)}
            </Typography>
          </Stack>
        </CardContent>
        {additionalInfo && renderCardInfo(additionalInfo)}
      </Link>

      {bottomContent && (
        <CardContent sx={{ px: 2, py: 3 }}>{bottomContent()}</CardContent>
      )}
    </Card>
  );
};
