import { useState } from 'react';

import { Box, Button, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { ModalBase } from './Base';

const meta: Meta<typeof ModalBase> = {
  title: 'UI/Components/ModalBase',
  component: ModalBase,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    open: {
      control: 'boolean',
      description: 'Открыта ли модалка'
    },
    onClose: {
      action: 'closed',
      description: 'Обработчик закрытия'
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
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Открыть модалку</Button>
        <ModalBase {...args} open={open} onClose={() => setOpen(false)}>
          <Typography variant='h6' gutterBottom>
            Заголовок модалки
          </Typography>
          <Typography variant='body1' color='text.secondary'>
            Это содержимое базовой модалки. Здесь может быть любой контент.
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Button variant='contained' onClick={() => setOpen(false)}>
              Закрыть
            </Button>
          </Box>
        </ModalBase>
      </div>
    );
  },
  args: {}
};

export const WithForm: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Открыть форму</Button>
        <ModalBase {...args} open={open} onClose={() => setOpen(false)}>
          <Typography variant='h6' gutterBottom>
            Форма в модалке
          </Typography>
          <Box component='form' sx={{ width: '100%' }}>
            <Box sx={{ mb: 2 }}>
              <input
                type='text'
                placeholder='Введите имя'
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  background: 'white',
                  color: 'black'
                }}
              />
            </Box>
            <Box sx={{ mb: 2 }}>
              <input
                type='email'
                placeholder='Введите email'
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  background: 'white',
                  color: 'black'
                }}
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button variant='contained' onClick={() => setOpen(false)}>
                Сохранить
              </Button>
              <Button variant='outlined' onClick={() => setOpen(false)}>
                Отмена
              </Button>
            </Box>
          </Box>
        </ModalBase>
      </div>
    );
  },
  args: {}
};

export const WithCustomContent: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Открыть кастомную модалку</Button>
        <ModalBase
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          dialogContentSx={{
            background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
            color: 'white'
          }}
        >
          <Typography variant='h5' gutterBottom>
            Кастомная модалка
          </Typography>
          <Typography variant='body1' sx={{ mb: 3 }}>
            Эта модалка имеет кастомные стили с градиентным фоном.
          </Typography>
          <Box
            sx={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: 2,
              borderRadius: 2,
              mb: 2
            }}
          >
            <Typography variant='body2'>
              Контент в полупрозрачном блоке
            </Typography>
          </Box>
          <Button
            variant='contained'
            onClick={() => setOpen(false)}
            sx={{
              background: 'white',
              color: '#2196F3',
              '&:hover': { background: '#f5f5f5' }
            }}
          >
            Закрыть
          </Button>
        </ModalBase>
      </div>
    );
  },
  args: {}
};
