import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { ButtonWithLoader } from './WithLoader';

const meta: Meta<typeof ButtonWithLoader> = {
  title: 'UI/Button/WithLoader',
  component: ButtonWithLoader,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    isLoading: {
      control: 'boolean',
      description: 'Отображать ли лоадер'
    },
    disabled: {
      control: 'boolean',
      description: 'Заблокирована ли кнопка'
    },
    children: {
      control: 'text',
      description: 'Текст кнопки'
    },
    variant: {
      control: 'select',
      options: ['text', 'outlined', 'contained'],
      description: 'Вариант кнопки'
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'error', 'info', 'warning'],
      description: 'Цвет кнопки'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Кнопка с лоадером',
    isLoading: false,
    disabled: false
  }
};

export const Loading: Story = {
  args: {
    children: 'Загрузка...',
    isLoading: true,
    disabled: false
  }
};

export const Disabled: Story = {
  args: {
    children: 'Заблокированная кнопка',
    isLoading: false,
    disabled: true
  }
};

export const LoadingAndDisabled: Story = {
  args: {
    children: 'Загрузка...',
    isLoading: true,
    disabled: true
  }
};

export const Outlined: Story = {
  args: {
    children: 'Outlined кнопка',
    variant: 'outlined',
    isLoading: false,
    disabled: false
  }
};

export const Contained: Story = {
  args: {
    children: 'Contained кнопка',
    variant: 'contained',
    isLoading: false,
    disabled: false
  }
};

export const Success: Story = {
  args: {
    children: 'Успех',
    color: 'success',
    variant: 'contained',
    isLoading: false,
    disabled: false
  }
};

export const Error: Story = {
  args: {
    children: 'Ошибка',
    color: 'error',
    variant: 'contained',
    isLoading: false,
    disabled: false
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
        gap: '16px',
        width: '200px'
      }}
    >
      <ButtonWithLoader variant='contained' color='primary'>
        Обычная кнопка
      </ButtonWithLoader>
      <ButtonWithLoader variant='contained' color='primary' isLoading>
        Загружается...
      </ButtonWithLoader>
      <ButtonWithLoader variant='outlined' color='secondary'>
        Outlined кнопка
      </ButtonWithLoader>
      <ButtonWithLoader variant='outlined' color='secondary' isLoading>
        Outlined загрузка
      </ButtonWithLoader>
      <ButtonWithLoader variant='text' color='success'>
        Text кнопка
      </ButtonWithLoader>
      <ButtonWithLoader variant='text' color='success' disabled>
        Заблокированная
      </ButtonWithLoader>
    </Box>
  )
};
