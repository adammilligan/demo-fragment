import React from 'react';

import { Stack, Typography } from '@mui/material';
import { indigo } from '@mui/material/colors';
import { Link } from 'react-router-dom';
import isURL from 'validator/lib/isURL';

import { EMPTY_FIELD_VALUE } from '@/shared/constants';

interface IInfoFieldWithTitleProps {
  title: string;
  description: string | number | undefined;
  defaultDescription?: string;
  sx?: React.CSSProperties;
}

/**
 * Компонент для отображения описания и заголовка
 * @param root0 - пропсы компонента
 * @param root0.title - текст заголовка
 * @param root0.description - текст описания
 * @param root0.defaultDescription - текст при отсутствии описания
 * @param root0.sx - дополнительные стили
 */
const InfoFieldWithTitle = ({
  title,
  description,
  defaultDescription = EMPTY_FIELD_VALUE,
  sx
}: IInfoFieldWithTitleProps) => {
  const checkedDescription = description
    ? String(description)
    : defaultDescription;

  return (
    <Stack gap={2} sx={sx || null}>
      <Typography variant='subtitle2' lineHeight='17px' color={indigo[700]}>
        {title}
      </Typography>
      {isURL(checkedDescription) ? (
        <Link to={checkedDescription} target='_blank'>
          <Typography variant='body/roboto/14' color='primary.main'>
            {checkedDescription}
          </Typography>
        </Link>
      ) : (
        <Typography
          variant='body/roboto/14'
          whiteSpace='pre-line'
          color='text.secondary'
        >
          {checkedDescription}
        </Typography>
      )}
    </Stack>
  );
};

export default InfoFieldWithTitle;
