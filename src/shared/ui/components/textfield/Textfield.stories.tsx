import { useState } from 'react';

import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { TextField } from './Textfield';

const meta: Meta<typeof TextField> = {
  title: 'UI/Components/TextField',
  component: TextField,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Заголовок поля'
    },
    error: {
      control: 'text',
      description: 'Текст ошибки'
    },
    isShowLeftSymbols: {
      control: 'boolean',
      description: 'Показывать ли счетчик символов'
    },
    maxLength: {
      control: 'number',
      description: 'Максимальная длина'
    },
    colorVariant: {
      control: 'select',
      options: ['orange', undefined],
      description: 'Вариант цвета'
    },
    textColorVariant: {
      control: 'select',
      options: ['black', 'white'],
      description: 'Цвет текста'
    },
    variant: {
      control: 'select',
      options: ['outlined', 'filled', 'standard'],
      description: 'Вариант поля'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  /**
   * Рендер компонента
   * @param args - парамтеры
   */
  render: args => {
    const [value, setValue] = useState('');
    return (
      <TextField
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder='Введите текст'
      />
    );
  },
  args: {}
};

export const WithTitle: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [value, setValue] = useState('');
    return (
      <TextField
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder='Введите текст'
      />
    );
  },
  args: {
    title: 'Название поля'
  }
};

export const WithError: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [value, setValue] = useState('');
    return (
      <TextField
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder='Введите текст'
      />
    );
  },
  args: {
    title: 'Поле с ошибкой',
    error: 'Это поле обязательно для заполнения'
  }
};

export const WithCharacterCount: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [value, setValue] = useState('');
    return (
      <TextField
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder='Введите текст'
      />
    );
  },
  args: {
    title: 'Поле со счетчиком символов',
    isShowLeftSymbols: true,
    maxLength: 100
  }
};

export const OrangeVariant: Story = {
  /**
   * Рендер компонента
   * @param args - парамтеры
   */
  render: args => {
    const [value, setValue] = useState('');
    return (
      <TextField
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder='Оранжевое поле'
      />
    );
  },
  args: {
    title: 'Оранжевое поле',
    colorVariant: 'orange'
  }
};

export const Multiline: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [value, setValue] = useState('');
    return (
      <TextField
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder='Введите многострочный текст'
      />
    );
  },
  args: {
    title: 'Многострочное поле',
    multiline: true,
    rows: 4,
    isShowLeftSymbols: true,
    maxLength: 200
  }
};

export const Disabled: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    return <TextField {...args} value='Заблокированное поле' disabled />;
  },
  args: {
    title: 'Заблокированное поле'
  }
};

export const AllVariants: Story = {
  /**
   * Рендер компонента
   */
  render: () => {
    const [value1, setValue1] = useState('');
    const [value2, setValue2] = useState('');
    const [value3, setValue3] = useState('');

    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          width: '400px'
        }}
      >
        <TextField
          title='Обычное поле'
          value={value1}
          onChange={e => setValue1(e.target.value)}
          placeholder='Введите текст'
        />
        <TextField
          title='Поле с ошибкой'
          value={value2}
          onChange={e => setValue2(e.target.value)}
          placeholder='Введите текст'
          error='Обязательное поле'
        />
        <TextField
          title='Поле со счетчиком'
          value={value3}
          onChange={e => setValue3(e.target.value)}
          placeholder='Введите текст'
          isShowLeftSymbols={true}
          maxLength={50}
        />
      </Box>
    );
  }
};
