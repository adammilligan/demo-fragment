import { Box, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import TruncatedList from './TruncatedList';

const meta: Meta<typeof TruncatedList> = {
  title: 'UI/Components/TruncatedList',
  component: TruncatedList,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: 'object',
      description: 'Массив элементов для отображения'
    },
    widthReduction: {
      control: 'number',
      description:
        'Значение на которое будет обрезана максимальная ширина контейнера'
    },
    isMoreTextClickable: {
      control: 'boolean',
      description: 'Позволяет сделать кнопку "еще..." кликабельной'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const shortItems = ['Актер', 'Режиссер', 'Продюсер'];
const mediumItems = [
  'Актер',
  'Режиссер',
  'Продюсер',
  'Сценарист',
  'Оператор',
  'Композитор'
];
const longItems = [
  'Актер',
  'Режиссер',
  'Продюсер',
  'Сценарист',
  'Оператор',
  'Композитор',
  'Художник-постановщик',
  'Звукорежиссер',
  'Монтажер',
  'Костюмер',
  'Гример',
  'Каскадер'
];

export const Default: Story = {
  args: {
    items: mediumItems
  }
};

export const ShortList: Story = {
  args: {
    items: shortItems
  }
};

export const LongList: Story = {
  args: {
    items: longItems
  }
};

export const WithWidthReduction: Story = {
  args: {
    items: longItems,
    widthReduction: 50
  }
};

export const ClickableMore: Story = {
  args: {
    items: longItems,
    isMoreTextClickable: true
  }
};

export const InNarrowContainer: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => (
    <Box sx={{ width: '200px', border: '1px solid #ccc', padding: '16px' }}>
      <TruncatedList {...args} />
    </Box>
  ),
  args: {
    items: longItems
  }
};

export const InWideContainer: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => (
    <Box sx={{ width: '500px', border: '1px solid #ccc', padding: '16px' }}>
      <TruncatedList {...args} />
    </Box>
  ),
  args: {
    items: longItems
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
        <Typography variant='h4'>Обычный список:</Typography>
        <Box sx={{ border: '1px solid #eee', padding: '8px' }}>
          <TruncatedList items={longItems} />
        </Box>
      </Box>

      <Box>
        <Typography variant='h4'>Кликабельный "еще...":</Typography>
        <Box sx={{ border: '1px solid #eee', padding: '8px' }}>
          <TruncatedList items={longItems} isMoreTextClickable={true} />
        </Box>
      </Box>

      <Box>
        <Typography variant='h4'>С уменьшением ширины:</Typography>
        <Box sx={{ border: '1px solid #eee', padding: '8px' }}>
          <TruncatedList items={longItems} widthReduction={100} />
        </Box>
      </Box>

      <Box>
        <Typography variant='h4'>Короткий список:</Typography>
        <Box sx={{ border: '1px solid #eee', padding: '8px' }}>
          <TruncatedList items={shortItems} />
        </Box>
      </Box>
    </Box>
  )
};
