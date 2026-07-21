import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { NavigationButton } from './NavigationButton';

const meta: Meta<typeof NavigationButton> = {
  title: 'UI/Button/NavigationButton',
  component: NavigationButton,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Направление кнопки'
    },
    disabled: {
      control: 'boolean',
      description: 'Флаг блокировки кнопки'
    },
    onClick: {
      action: 'clicked',
      description: 'Обработчик клика'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Left: Story = {
  args: {
    direction: 'left',
    disabled: false
  }
};

export const Right: Story = {
  args: {
    direction: 'right',
    disabled: false
  }
};

export const Disabled: Story = {
  args: {
    direction: 'left',
    disabled: true
  }
};

export const BothDirections: Story = {
  /**
   * Рендер кнопки
   * @param args - параметры
   */
  render: args => (
    <Box sx={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <NavigationButton {...args} direction='left' />
      <span>Навигация</span>
      <NavigationButton {...args} direction='right' />
    </Box>
  ),
  args: {
    disabled: false
  }
};

export const WithBackground: Story = {
  args: {
    direction: 'left',
    disabled: false,
    sx: {
      background: 'rgba(0, 0, 0, 0.5)',
      borderRadius: '50%',
      '&:hover': {
        background: 'rgba(0, 0, 0, 0.7)'
      }
    }
  }
};
