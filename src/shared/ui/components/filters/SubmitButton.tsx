import { Button } from '@mui/material';

interface IProps {
  text: string;
  isLoading: boolean;
}

/**
 * Рендер кнопки для фильтров
 * @param root0 - пропсы
 * @param root0.text - текст кнопки
 * @param root0.isLoading - флаг загрузки данных
 */
export const FiltersSubmitButton = ({ text, isLoading }: IProps) => (
  <Button
    disabled={isLoading}
    size='large'
    sx={{
      width: '100%',
      maxWidth: 'calc(100% - 32px)',
      minWidth: 'fit-content',
      pointerEvents: 'all',
      textWrap: 'nowrap'
    }}
    variant='contained'
    type='submit'
  >
    {text}
  </Button>
);
