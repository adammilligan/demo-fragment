import { Button, ButtonProps, Typography } from '@mui/material';

interface IProps {
  isShowFullText: boolean;
  setIsShowFullText: (value: boolean) => void;
}

/**
 * Кнопка для отображения и скрытия полного текста
 * @param root0 Пропсы
 * @param root0.isShowFullText - Отображать ли полный текст
 * @param root0.setIsShowFullText - Изменить отображение полного текста
 */
export const ButtonShowMore = ({
  isShowFullText,
  setIsShowFullText,
  ...otherProps
}: IProps & ButtonProps) => {
  return (
    <Button
      sx={{ alignSelf: 'start', left: -8 }}
      onClick={() => setIsShowFullText(!isShowFullText)}
      variant='text'
      {...otherProps}
    >
      <Typography variant='body/roboto/14' color='primary.main'>
        {isShowFullText ? 'Скрыть' : 'Читать полностью'}
      </Typography>
    </Button>
  );
};
