import DoneIcon from '@mui/icons-material/Done';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import { Box } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { StatusInfoButton } from './StatusInfoButton';

const meta: Meta<typeof StatusInfoButton> = {
  title: 'UI/Button/StatusInfoButton',
  component: StatusInfoButton,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: ['success', 'error', 'info'],
      description: 'Цвет кнопки'
    },
    text: {
      control: 'text',
      description: 'Текст кнопки'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    color: 'success',
    text: 'Успешно выполнено',
    endIcon: <DoneIcon />
  }
};

export const Error: Story = {
  args: {
    color: 'error',
    text: 'Произошла ошибка',
    endIcon: <ErrorIcon />
  }
};

export const Info: Story = {
  args: {
    color: 'info',
    text: 'Информационное сообщение',
    endIcon: <InfoIcon />
  }
};

export const WithoutIcon: Story = {
  args: {
    color: 'success',
    text: 'Кнопка без иконки'
  }
};

export const LongText: Story = {
  args: {
    color: 'info',
    text: 'Очень длинный текст кнопки, который может не поместиться в одну строку',
    endIcon: <InfoIcon />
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
        width: '300px'
      }}
    >
      <StatusInfoButton
        color='success'
        text='Успешно выполнено'
        endIcon={<DoneIcon />}
      />
      <StatusInfoButton
        color='error'
        text='Произошла ошибка'
        endIcon={<ErrorIcon />}
      />
      <StatusInfoButton
        color='info'
        text='Информационное сообщение'
        endIcon={<InfoIcon />}
      />
      <StatusInfoButton color='success' text='Кнопка без иконки' />
    </Box>
  )
};
