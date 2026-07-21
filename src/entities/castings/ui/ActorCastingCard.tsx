import { JSX, useState } from 'react';

import { Box, Chip, Stack } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import dayjs from 'dayjs';
import { Link } from 'react-router-dom';

import { ACTOR_ROUTES, salaryPeriodMap } from '@/shared/constants';

import {
  CastingCardFooterInfo,
  getDisabledText,
  ICasting
} from '@/entities/castings';

import { BaseCastingCard } from './BaseCastingCard';

interface ICandidateCastingCardProps {
  casting: ICasting;
  isDisabled?: boolean;
  footerVariant?: 'column' | 'row';
  actions?: () => JSX.Element;
  isViewOnly?: boolean;
  maxWidth?: number;
}

/**
 * Подсказка о приглашении на кастинг
 * @param isHasInvitation - был ли приглашен
 * @param isHasResponse - откликался ли актер сам
 * @param isHovered - наведение на карточку
 */
const renderLabelChip = (
  isHasInvitation: boolean,
  isHasResponse: boolean,
  isHovered: boolean
) => {
  const { palette } = useTheme();

  const labelText = isHasInvitation ? 'Вас пригласили' : 'Вы откликнулись';
  return (isHasInvitation || isHasResponse) && isHovered ? (
    <Chip
      label={labelText}
      sx={{
        color: palette.common.white,
        position: 'absolute',
        top: -10,
        right: 0,
        height: '24px',
        fontWeight: 500,
        fontSize: 13,
        borderRadius: '12px',
        background: palette.gradients.secondary,
        zIndex: 10
      }}
    />
  ) : null;
};

/**
 * Карточка кастинга для актера
 * @param root0 - пропсы
 * @param root0.casting - данные кастинга
 * @param root0.footerVariant - вариант футера
 * @param root0.actions - взаимодействие актера с карточкой
 * @param root0.isViewOnly - параметр отвечающий за то, что карточку можно только просматривать и нельзя взаимодействовать
 * @param root0.isDisabled - заблокирована ли карточка
 */
export const ActorCastingCard = ({
  casting,
  isDisabled = false,
  isViewOnly = false,
  footerVariant = 'column',
  actions
}: ICandidateCastingCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  /**
   * Вывод кастомного Chip
   * @param label Заголовок
   */
  const renderChip = (label: string) => (
    <Chip
      disabled={isDisabled}
      label={label}
      sx={{
        backgroundColor: 'rgba(239, 108, 0, 0.08)'
      }}
    />
  );

  /**
   * Дополнительная информация для карточки
   */
  const extraInfoContent = () => (
    <Stack flexDirection='row' gap={2}>
      {renderChip(casting.role_name)}
      {renderChip(casting.project_category_name)}
    </Stack>
  );

  /**
   * Контент футера карточки
   */
  const footerContent = () => (
    <Stack
      gap={4}
      sx={{
        flexDirection: {
          sx: 'column',
          sm: footerVariant
        }
      }}
    >
      <Box
        display='flex'
        gap={4}
        width='100%'
        sx={{ opacity: isDisabled ? 0.5 : 1 }}
      >
        <CastingCardFooterInfo
          title='Прием заявок'
          description={`до ${dayjs(casting.application_deadline_date).format('DD.MM.YY')}`}
        />

        {casting.salary_period && !!casting.salary && (
          <CastingCardFooterInfo
            title='Оплата'
            description={`${casting.salary} ₽/${
              salaryPeriodMap[casting.salary_period.id] ||
              casting.salary_period.name
            }`}
          />
        )}
      </Box>

      {actions && (
        <Box
          onClick={event => {
            event.preventDefault();
          }}
        >
          {actions()}
        </Box>
      )}
    </Stack>
  );

  /**
   * Рендер карточки кастинга
   */
  const cardContent = () => (
    <BaseCastingCard
      isDisabled={isDisabled}
      disabledText={{ text: getDisabledText(casting), variant: 'h4' }}
      name={casting.name}
      description={casting.character_description}
      filmingLocations={casting.filming_locations}
      footerContent={footerContent}
      extraInfo={extraInfoContent}
      projectName={casting.project_name}
      maxWidth={453}
    />
  );

  return isViewOnly || isDisabled ? (
    cardContent()
  ) : (
    <Link
      to={ACTOR_ROUTES.events.castings.show(casting.project_id, casting.id)}
      style={{
        textDecoration: 'none',
        position: 'relative'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {renderLabelChip(casting.has_invitation, casting.has_response, isHovered)}
      <Box sx={{ position: 'relative', width: '100%' }}>{cardContent()}</Box>
    </Link>
  );
};
