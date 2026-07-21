import { Box, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import TruncatedText from './TruncatedText';

const meta: Meta<typeof TruncatedText> = {
  title: 'UI/Components/TruncatedText',
  component: TruncatedText,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    maxLines: {
      control: 'number',
      description: 'Максимальное количество строк'
    },
    maxWidth: {
      control: 'text',
      description: 'Максимальная ширина'
    },
    height: {
      control: 'number',
      description: 'Максимальная высота в пикселях'
    },
    lineHeight: {
      control: 'number',
      description: 'Высота строки'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const longText =
  'Это очень длинный текст, который содержит много информации и должен быть обрезан после определенного количества' +
  ' строк. Этот текст демонстрирует работу компонента TruncatedText, который автоматически добавляет многоточие в конце,' +
  ' когда текст превышает указанное количество строк.';

export const Default: Story = {
  args: {
    children: longText,
    maxLines: 3
  }
};

export const TwoLines: Story = {
  args: {
    children: longText,
    maxLines: 2
  }
};

export const FiveLines: Story = {
  args: {
    children: longText,
    maxLines: 5
  }
};

export const WithMaxWidth: Story = {
  args: {
    children: longText,
    maxLines: 3,
    maxWidth: '300px'
  }
};

export const WithHeight: Story = {
  args: {
    children: longText,
    maxLines: 3,
    height: 100
  }
};

export const CustomLineHeight: Story = {
  args: {
    children: longText,
    maxLines: 3,
    lineHeight: 1.8
  }
};

export const ShortText: Story = {
  args: {
    children: 'Короткий текст',
    maxLines: 3
  }
};

export const MultipleParagraphs: Story = {
  args: {
    children: (
      <Box>
        <Typography variant='body1'>
          Первый абзац с длинным текстом, который может быть обрезан.
        </Typography>
        <Typography variant='body1'>
          Второй абзац с еще более длинным текстом, который также может быть
          обрезан.
        </Typography>
        <Typography variant='body1'>
          Третий абзац для демонстрации работы с несколькими абзацами.
        </Typography>
      </Box>
    ),
    maxLines: 4
  }
};

export const AllVariants: Story = {
  /**
   * Рендер компонента
   */
  render: () => (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        width: '600px'
      }}
    >
      <Box>
        <Typography variant='h4'>2 строки:</Typography>
        <TruncatedText maxLines={2}>{longText}</TruncatedText>
      </Box>
      <Box>
        <Typography variant='h4'>3 строки:</Typography>
        <TruncatedText maxLines={3}>{longText}</TruncatedText>
      </Box>
      <Box>
        <Typography variant='h4'>5 строк:</Typography>
        <TruncatedText maxLines={5}>{longText}</TruncatedText>
      </Box>
      <Box>
        <Typography variant='h4'>С ограничением ширины (300px):</Typography>
        <TruncatedText maxLines={3} maxWidth='300px'>
          {longText}
        </TruncatedText>
      </Box>
    </Box>
  )
};
