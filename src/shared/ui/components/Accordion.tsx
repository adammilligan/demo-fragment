import { ReactNode, useState } from 'react';

import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  AccordionDetails,
  AccordionProps,
  AccordionSummary,
  Box,
  Button,
  Accordion as MUIAccordion,
  Stack,
  SxProps,
  Theme,
  Typography
} from '@mui/material';

// Создаем новый тип, который расширяет AccordionProps
interface CustomAccordionProps extends AccordionProps {
  title: string;
  styleVariant?: TStyleVariant;
  isAccordionExpanded?: boolean;
  header?: string;
  rightSlot?: () => ReactNode;
}

type TStyleVariant = 'outlined' | 'contained';

/**
 * Кастомный аккордеон
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 * @param root0.title Основной заголовок
 * @param root0.header Второстепенный заголовок
 * @param root0.styleVariant Вариант стилизации
 * @param root0.rightSlot Слот с контентов справа от заголовка
 * @param root0.isAccordionExpanded Развернут ли аккордион
 */
export const Accordion = ({
  children,
  title,
  styleVariant = 'outlined',
  rightSlot,
  isAccordionExpanded = true,
  header,
  ...otherProps
}: CustomAccordionProps) => {
  const [isExpanded, setIsExpanded] = useState(isAccordionExpanded);

  const styleVariants: Record<TStyleVariant, SxProps<Theme>> = {
    contained: { borderWidth: 0 },
    outlined: { borderWidth: 1 }
  };

  /**
   * Обработчик для сворачивания аккордеона
   */
  const handleCollapse = () => {
    setIsExpanded(false);
  };

  /**
   * Отрисовка иконки разворота по варианту стилизации аккопдиона
   */
  const renderIconByAccordionStyleVariant = () => {
    if (styleVariant === 'contained') return <ExpandMoreIcon />;
    if (styleVariant === 'outlined')
      return !isExpanded ? <ExpandMoreIcon /> : undefined;
  };

  return (
    <MUIAccordion
      expanded={isExpanded}
      onChange={(_, newExpanded) => setIsExpanded(newExpanded)}
      defaultExpanded
      sx={styleVariants[styleVariant]}
      {...otherProps}
    >
      <AccordionSummary>
        <Box
          display='flex'
          alignItems='center'
          justifyContent='space-between'
          width='100%'
        >
          <Stack gap={2}>
            {header && <Typography variant='h5'>{header}</Typography>}
            <Typography variant='h6'>{title}</Typography>
          </Stack>

          <Box display='flex' alignItems='center' gap={2}>
            {rightSlot && isExpanded && rightSlot()}
            {renderIconByAccordionStyleVariant()}
          </Box>
        </Box>
      </AccordionSummary>

      <AccordionDetails>
        {children}
        {isExpanded && styleVariant === 'outlined' && (
          <Stack textAlign='center' mt={5}>
            <Box display='flex' justifyContent='center'>
              <Button
                onClick={handleCollapse}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textDecoration: 'none',
                  fontSize: '14px',
                  color: 'textPrimary',
                  gap: 1
                }}
              >
                Свернуть
                <ExpandLessIcon />
              </Button>
            </Box>
          </Stack>
        )}
      </AccordionDetails>
    </MUIAccordion>
  );
};
