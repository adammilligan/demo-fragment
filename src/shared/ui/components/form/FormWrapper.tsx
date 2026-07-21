import CloseIcon from '@mui/icons-material/Close';
import { Button, IconButton, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

interface IFormWrapperProps {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
  isValid?: boolean;
  isChanged?: boolean;
  defaultValue?: boolean;
  submitLabel?: string;
}

/** TODO: Пока используется только для создания опыта работы и образования */
/** TODO: Если не будет больше нигде использоваться - убрать из shared */
/**
 * @param root0 - пропсы компонента
 * @param root0.children - вложенные элементы формы
 * @param root0.onClose - закрыть форму
 * @param root0.title - заголовок формы
 * @param root0.onSubmit - сохранить данные
 * @param root0.isValid - форма валидна
 * @param root0.isChanged - данные изменились
 * @param root0.defaultValue - данные по умолчанию
 * @param root0.submitLabel - текст на кнопке сабмита
 */
export const FormWrapper = ({
  children,
  onClose,
  title,
  onSubmit,
  isValid,
  isChanged,
  defaultValue,
  submitLabel = defaultValue ? 'Изменить' : 'Добавить'
}: IFormWrapperProps) => {
  const { shape, shadows } = useTheme();

  return (
    <Stack
      component='form'
      gap={6}
      sx={{ backgroundColor: 'rgba(2, 136, 209, 0.04)' }}
      borderRadius={shape.borderL}
      boxShadow={shadows[6]}
      p={6}
      onSubmit={onSubmit}
    >
      <Stack
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
      >
        <Typography variant='subtitle2'>{title}</Typography>

        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Stack>

      {children}

      {onSubmit && (
        <Button
          variant='contained'
          size='large'
          sx={{ width: 'fit-content', alignSelf: 'center' }}
          disabled={!isValid || !isChanged}
          type='submit'
        >
          {submitLabel}
        </Button>
      )}
    </Stack>
  );
};
