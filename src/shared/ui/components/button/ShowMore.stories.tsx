import { useState } from 'react';

import { Box, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { ButtonShowMore } from './ShowMore';

const meta: Meta<typeof ButtonShowMore> = {
  title: 'UI/Button/ShowMore',
  component: ButtonShowMore,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    isShowFullText: {
      control: 'boolean',
      description: 'Отображать ли полный текст'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [isShowFullText, setIsShowFullText] = useState(false);
    return (
      <Box sx={{ maxWidth: '300px' }}>
        <Typography variant='body1'>
          {isShowFullText
            ? 'Это полный текст, который можно скрыть, нажав на кнопку "Скрыть".' +
              ' Этот текст содержит больше информации и занимает больше места на экране.'
            : 'Это сокращенный текст...'}
        </Typography>
        <ButtonShowMore
          {...args}
          isShowFullText={isShowFullText}
          setIsShowFullText={setIsShowFullText}
        />
      </Box>
    );
  },
  args: {}
};

export const WithLongText: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [isShowFullText, setIsShowFullText] = useState(false);
    return (
      <Box sx={{ maxWidth: '400px' }}>
        <Typography variant='body1'>
          {isShowFullText
            ? 'Это очень длинный текст, который содержит много информации.' +
              ' Он может быть очень подробным и занимать много места на экране.' +
              ' Пользователь может захотеть скрыть его, чтобы освободить место для другого контента.' +
              ' Кнопка "Скрыть" позволяет это сделать.'
            : 'Это очень длинный текст, который содержит много информации...'}
        </Typography>
        <ButtonShowMore
          {...args}
          isShowFullText={isShowFullText}
          setIsShowFullText={setIsShowFullText}
        />
      </Box>
    );
  },
  args: {}
};

export const InitiallyExpanded: Story = {
  /**
   * Рендер компонента
   * @param args - парамтеры
   */
  render: args => {
    const [isShowFullText, setIsShowFullText] = useState(true);
    return (
      <Box sx={{ maxWidth: '300px' }}>
        <Typography variant='body1'>
          {isShowFullText
            ? 'Этот текст изначально развернут полностью. Пользователь может свернуть его, нажав на кнопку "Скрыть".'
            : 'Этот текст изначально развернут...'}
        </Typography>
        <ButtonShowMore
          {...args}
          isShowFullText={isShowFullText}
          setIsShowFullText={setIsShowFullText}
        />
      </Box>
    );
  },
  args: {}
};
