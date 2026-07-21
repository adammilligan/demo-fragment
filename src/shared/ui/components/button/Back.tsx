import { Button } from '@mui/material';
import { Link, LinkProps } from 'react-router-dom';

import ArrowBackShort from '@/shared/ui/icons/ArrowBackShort.svg';

interface IProps {
  to: LinkProps['to'];
  text: string;
}

/**
 * Кнопка перехода назад
 * @param root0 Пропсы
 * @param root0.to Куда переходим(роут)
 * @param root0.text Текст кнопки
 */
export const BackButton = ({ to, text }: IProps) => {
  return (
    <Link to={to}>
      <Button
        variant='text'
        size='small'
        sx={{ gap: 2, paddingX: 0, ':hover': { background: 'none' } }}
      >
        <ArrowBackShort />
        {text}
      </Button>
    </Link>
  );
};
