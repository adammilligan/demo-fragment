import { Box, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { Accordion } from './Accordion';

const meta: Meta<typeof Accordion> = {
  title: 'UI/Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'padded'
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Основной заголовок аккордеона'
    },
    header: {
      control: 'text',
      description: 'Второстепенный заголовок'
    },
    styleVariant: {
      control: 'select',
      options: ['outlined', 'contained'],
      description: 'Вариант стилизации'
    },
    isAccordionExpanded: {
      control: 'boolean',
      description: 'Развернут ли аккордеон по умолчанию'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Основной заголовок',
    children: (
      <Box>
        <Typography variant='body1'>
          Это содержимое аккордеона. Здесь может быть любой контент.
        </Typography>
        <Typography variant='body1'>
          Аккордеон может содержать текст, формы, изображения и другие
          компоненты.
        </Typography>
      </Box>
    )
  }
};

export const WithHeader: Story = {
  args: {
    title: 'Основной заголовок',
    header: 'Дополнительный заголовок',
    children: (
      <Box>
        <Typography variant='body1'>
          Аккордеон с дополнительным заголовком.
        </Typography>
        <Typography variant='body1'>
          Заголовок отображается над основным заголовком.
        </Typography>
      </Box>
    )
  }
};

export const Outlined: Story = {
  args: {
    title: 'Outlined аккордеон',
    styleVariant: 'outlined',
    children: (
      <Box>
        <Typography variant='body1'>
          Это outlined версия аккордеона с рамкой.
        </Typography>
        <Typography variant='body1'>Внизу есть кнопка "Свернуть".</Typography>
      </Box>
    )
  }
};

export const Contained: Story = {
  args: {
    title: 'Contained аккордеон',
    styleVariant: 'contained',
    children: (
      <Box>
        <Typography variant='body1'>
          Это contained версия аккордеона без рамки.
        </Typography>
        <Typography variant='body1'>Стиль более минималистичный.</Typography>
      </Box>
    )
  }
};

export const WithRightSlot: Story = {
  args: {
    title: 'Аккордеон с правым слотом',
    /**
     * Рендер правого слота
     */
    rightSlot: () => (
      <button
        style={{
          padding: '4px 8px',
          fontSize: '12px',
          background: '#2196F3',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Действие
      </button>
    ),
    children: (
      <Box>
        <Typography variant='body1'>
          Аккордеон с дополнительным элементом справа от заголовка.
        </Typography>
        <Typography variant='body1'>
          Правый слот отображается только когда аккордеон развернут.
        </Typography>
      </Box>
    )
  }
};

export const Collapsed: Story = {
  args: {
    title: 'Свернутый аккордеон',
    isAccordionExpanded: false,
    children: (
      <Box>
        <Typography variant='body1'>
          Этот аккордеон изначально свернут.
        </Typography>
        <Typography variant='body1'>
          Нажмите на заголовок, чтобы развернуть.
        </Typography>
      </Box>
    )
  }
};
