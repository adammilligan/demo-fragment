import { ReactNode } from 'react';

import {
  Card,
  Divider,
  Stack,
  SxProps,
  Theme,
  Typography,
  TypographyProps,
  useTheme
} from '@mui/material';
import { indigo } from '@mui/material/colors';

import TruncatedText from '@/shared/ui/components/TruncatedText';

import { ISelectValue } from '@/shared/types/select';

interface IProps {
  name: string;
  description?: string;
  filmingLocations?: ISelectValue[];
  maxWidth?: number;
  footerContent: () => ReactNode;
  actions?: () => ReactNode;
  extraInfo?: () => ReactNode;
  isAddShadowOnHover?: boolean;
  actionButtonSlot?: () => ReactNode;
  projectName?: string;
  topContent?: () => ReactNode;
  sx?: SxProps<Theme>;
  isDisabled?: boolean;
  disabledText?: {
    text: string | undefined;
    variant: TypographyProps['variant'];
  };
}

/**
 * Базовая карточка кастинга
 * @param root0 - пропсы
 * @param root0.name - название кастинга
 * @param root0.description - описание кастинга
 * @param root0.filmingLocations - локации съемок
 * @param root0.extraInfo - слот с дополнительной информацией
 * @param root0.footerContent - слот футера карточки
 * @param root0.actions - слот кнопки с действиями
 * @param root0.maxWidth - максимальная ширина карточки
 * @param root0.isAddShadowOnHover - добавлять ли тень при наведении на карточку
 * @param root0.actionButtonSlot - - слот для кнопки
 * @param root0.projectName - имя проекта
 * @param root0.topContent - опционально, контент над основной карточкой
 * @param root0.sx - опционально, стили sx
 * @param root0.isDisabled - заблокирована ли карточка
 * @param root0.disabledText - текст для заблокированной карточки
 */
export const BaseCastingCard = ({
  name,
  description,
  filmingLocations,
  extraInfo,
  footerContent,
  actions,
  projectName,
  isAddShadowOnHover = false,
  maxWidth,
  actionButtonSlot,
  topContent,
  sx,
  disabledText,
  isDisabled = false
}: IProps) => {
  const { palette, shadows } = useTheme();

  const contentOpacity = isDisabled ? 0.5 : 1;

  /**
   * Рендер мест проведения съемок
   */
  const renderFilmLocations = () => (
    <TruncatedText maxLines={1} lineHeight='14px' height={15}>
      <Typography variant='body/montserrat/12' color={indigo[700]}>
        Место съемки:{' '}
        {filmingLocations && filmingLocations?.length > 0
          ? filmingLocations.map(location => location.name).join(', ')
          : 'Не указано'}
      </Typography>
    </TruncatedText>
  );

  /**
   * Рендер описания кастинга
   */
  const renderDescription = () =>
    description && (
      <TruncatedText maxLines={2} lineHeight='14px' height={32}>
        <Typography variant='body/roboto/12' color={palette.text.secondary}>
          {description}
        </Typography>
      </TruncatedText>
    );

  /**
   * Рендер названия проекта
   */
  const renderProjectName = () =>
    projectName && (
      <TruncatedText maxLines={2}>
        <Typography variant='body/montserrat/12'>
          Проект: {projectName}
        </Typography>
      </TruncatedText>
    );

  /**
   * Отрисовка текста для заблокированной карточки
   */
  const renderDisabledText = () =>
    disabledText &&
    disabledText.text && (
      <Typography
        variant={disabledText.variant}
        sx={{
          position: 'absolute',
          left: '50%',
          width: 'max-content',
          transform: 'translateX(-50%)',
          bottom: 38,
          color: palette.text.disabled
        }}
      >
        {disabledText.text}
      </Typography>
    );

  return (
    <Card
      sx={{
        maxWidth,
        width: '100%',
        minWidth: {
          xs: 'auto',
          sm: 320
        },
        height: '100%',
        '&:hover': {
          boxShadow: isAddShadowOnHover ? shadows[6] : ''
        },
        display: 'flex',
        flexDirection: 'column',
        ...sx
      }}
    >
      <Stack gap={4} position='relative' sx={{ flexGrow: 1 }}>
        <Stack
          gap={2}
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          {topContent && topContent()}
          <Stack gap={2} sx={{ opacity: contentOpacity }}>
            <Stack flexDirection='row' alignItems='start' height={40}>
              <TruncatedText maxLines={2} lineHeight='19px' height={40}>
                <Typography variant='h7'>{name}</Typography>
              </TruncatedText>

              {actions && actions()}
            </Stack>

            {renderFilmLocations()}

            {renderDescription()}

            {renderProjectName()}

            {renderDisabledText()}
          </Stack>

          {extraInfo && extraInfo()}
        </Stack>

        <Divider />

        {footerContent()}
        {actionButtonSlot && actionButtonSlot()}
      </Stack>
    </Card>
  );
};
