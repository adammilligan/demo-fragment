import { ReactNode, useEffect, useState } from 'react';

import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { IconButton, Stack, SxProps, Theme, useTheme } from '@mui/material';

import { ExpandedCircularProgress } from '@/shared/ui/components/circular-progress/ExpandedCircularProgress';
import { TooltipDark } from '@/shared/ui/components/tooltip/Dark';

import StarEmpty from '@/shared/ui/icons/StarEmpty.svg';
import StarFullFilled from '@/shared/ui/icons/StarFullFilled.svg';

import { TRespondCastingStatus } from '@/shared/types/respondStatus';

import {
  TNullableICastingExcerpt,
  TNullableRespondCastingStatus,
  useBookmarkFavoriteCastingMutation
} from '@/entities/castings';

const respondStatusIconStyles: SxProps<Theme> = {
  color: 'white',
  width: 24,
  height: 24
};

const mapRespondStatuses: Record<
  TRespondCastingStatus | 'default',
  {
    text: string;
    color: 'success' | 'error' | 'info' | 'secondary';
    icon: ReactNode;
  }
> = {
  approved: {
    text: 'Вы участвуете',
    color: 'success',
    icon: <CheckOutlinedIcon sx={respondStatusIconStyles} />
  },
  rejected: {
    text: 'Отклонена',
    color: 'error',
    icon: <CloseRoundedIcon sx={respondStatusIconStyles} />
  },
  pending: {
    text: 'Заявка подана',
    color: 'info',
    icon: <CheckOutlinedIcon sx={respondStatusIconStyles} />
  },
  default: {
    text: 'Откликнуться',
    color: 'secondary',
    icon: <ArrowForwardIosIcon sx={{ width: 16, height: 16 }} />
  }
};

interface IProps {
  castingId?: number;
  respondStatus?: TNullableRespondCastingStatus;
  bookmarked?: boolean;
  excerptData?: TNullableICastingExcerpt;
  isDisabled?: boolean;
  isHasInvitation?: boolean;
  isHasResponse?: boolean;
  isExcerptRequired?: boolean;
  invitationStatus?: TNullableRespondCastingStatus;
  invitationId?: number | null;
}

/**
 * Иконка избранного для кастинга
 * @param isBookmarked - находится ли кастинг в избранном
 * @param isPending - выполняется ли мутация
 */
const renderFavoriteIcon = (isBookmarked: boolean, isPending: boolean) => {
  if (isPending) {
    return <ExpandedCircularProgress size={20} />;
  }

  if (isBookmarked) {
    return (
      <TooltipDark title='Убрать из избранного' placement='top' arrow>
        <StarFullFilled />
      </TooltipDark>
    );
  }

  return (
    <TooltipDark title='Добавить в избранное' placement='top' arrow>
      <StarEmpty />
    </TooltipDark>
  );
};

/**
 * Действия актера с кастингом на главной (упрощённая demo-версия без модалки отклика).
 * @param root0 - пропсы
 * @param root0.castingId - id кастинга
 * @param root0.respondStatus - статус отклика
 * @param root0.bookmarked - флаг избранного
 * @param root0.isDisabled - заблокирована ли кнопка
 */
export const ActorCastingActions = ({
  castingId,
  isDisabled = false,
  respondStatus,
  bookmarked
}: IProps) => {
  const { palette } = useTheme();
  const [isBookmarked, setIsBookmarked] = useState(Boolean(bookmarked));

  const { mutate: addFavoritesMutate, isPending: isAddPending } =
    useBookmarkFavoriteCastingMutation('add');
  const { mutate: removeFavoritesMutate, isPending: isRemovePending } =
    useBookmarkFavoriteCastingMutation('remove');

  useEffect(() => {
    setIsBookmarked(Boolean(bookmarked));
  }, [bookmarked]);

  const statusKey = respondStatus || 'default';
  const statusView = mapRespondStatuses[statusKey];
  const isFavoritePending = isAddPending || isRemovePending;

  /**
   * Переключение избранного
   */
  const submitFavoritesMutate = () => {
    if (!castingId) return;

    /**
     * Обновление локального состояния после успешной мутации
     */
    const onSuccessUpdate = () => setIsBookmarked(prev => !prev);

    if (isBookmarked) {
      removeFavoritesMutate(castingId, { onSuccess: onSuccessUpdate });
    } else {
      addFavoritesMutate(castingId, { onSuccess: onSuccessUpdate });
    }
  };

  return (
    <Stack direction='row' gap={1} alignItems='center'>
      <TooltipDark title={statusView.text}>
        <IconButton
          disabled={isDisabled || statusKey !== 'default'}
          color={statusView.color}
          sx={{
            bgcolor: palette[statusView.color].main,
            '&:hover': { bgcolor: palette[statusView.color].dark },
            '&.Mui-disabled': {
              bgcolor: palette[statusView.color].main,
              opacity: 0.7
            }
          }}
        >
          {statusView.icon}
        </IconButton>
      </TooltipDark>

      <IconButton
        disabled={isDisabled || !castingId || isFavoritePending}
        onClick={submitFavoritesMutate}
      >
        {renderFavoriteIcon(isBookmarked, isFavoritePending)}
      </IconButton>
    </Stack>
  );
};
