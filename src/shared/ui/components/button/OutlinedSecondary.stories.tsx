import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { OutlinedSecondaryButton } from './OutlinedSecondary';

const meta: Meta<typeof OutlinedSecondaryButton> = {
  title: 'UI/Button/OutlinedSecondary',
  component: OutlinedSecondaryButton,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Текст кнопки'
    },
    disabled: {
      control: 'boolean',
      description: 'Флаг блокировки кнопки'
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Размер кнопки'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Градиентная кнопка'
  }
};

export const Small: Story = {
  args: {
    children: 'Маленькая кнопка',
    size: 'small'
  }
};

export const Large: Story = {
  args: {
    children: 'Большая кнопка',
    size: 'large'
  }
};

export const Disabled: Story = {
  args: {
    children: 'Заблокированная кнопка',
    disabled: true
  }
};

export const WithCustomText: Story = {
  args: {
    children: 'Кастомный текст кнопки',
    textSx: {
      fontSize: '18px',
      fontWeight: 'bold'
    }
  }
};

export const MultipleButtons: Story = {
  /**
   * Рендер компонента
   */
  render: () => (
    <Box sx={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <OutlinedSecondaryButton>Первая кнопка</OutlinedSecondaryButton>
      <OutlinedSecondaryButton size='small'>
        Вторая кнопка
      </OutlinedSecondaryButton>
      <OutlinedSecondaryButton size='large'>
        Третья кнопка
      </OutlinedSecondaryButton>
      <OutlinedSecondaryButton disabled>
        Заблокированная
      </OutlinedSecondaryButton>
    </Box>
  )
};
