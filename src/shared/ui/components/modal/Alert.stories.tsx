import { useState } from 'react';

import { Button, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { ModalAlert } from './Alert';

const meta: Meta<typeof ModalAlert> = {
  title: 'UI/Components/ModalAlert',
  component: ModalAlert,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Открыта ли модалка'
    },
    title: {
      control: 'text',
      description: 'Заголовок модалки'
    },
    description: {
      control: 'text',
      description: 'Описание модалки'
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
    const [isOpen, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Открыть предупреждение</Button>
        <ModalAlert
          {...args}
          isOpen={isOpen}
          onClose={() => setOpen(false)}
          actions={() => (
            <>
              <Button variant='contained' onClick={() => setOpen(false)}>
                Подтвердить
              </Button>
              <Button variant='outlined' onClick={() => setOpen(false)}>
                Отмена
              </Button>
            </>
          )}
        />
      </div>
    );
  },
  args: {
    title: 'Подтверждение действия',
    description: 'Вы уверены, что хотите выполнить это действие?'
  }
};

export const DeleteConfirmation: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [isOpen, setOpen] = useState(false);
    return (
      <div>
        <Button color='error' onClick={() => setOpen(true)}>
          Удалить элемент
        </Button>
        <ModalAlert
          {...args}
          isOpen={isOpen}
          onClose={() => setOpen(false)}
          title='Удаление элемента'
          description='Это действие нельзя будет отменить. Элемент будет удален навсегда.'
          actions={() => (
            <>
              <Button
                variant='contained'
                color='error'
                onClick={() => setOpen(false)}
              >
                Удалить
              </Button>
              <Button variant='outlined' onClick={() => setOpen(false)}>
                Отмена
              </Button>
            </>
          )}
        />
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
    const [isOpen, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>
          Открыть с кастомным контентом
        </Button>
        <ModalAlert
          {...args}
          isOpen={isOpen}
          onClose={() => setOpen(false)}
          title='Кастомное содержимое'
          description='Эта модалка содержит дополнительный контент'
          content={() => (
            <div
              style={{
                background: '#f5f5f5',
                padding: '16px',
                borderRadius: '8px',
                width: '100%'
              }}
            >
              <Typography variant='body1'>
                Дополнительная информация:
              </Typography>
              <ul>
                <li>Пункт 1</li>
                <li>Пункт 2</li>
                <li>Пункт 3</li>
              </ul>
            </div>
          )}
          actions={() => (
            <Button variant='contained' onClick={() => setOpen(false)}>
              Понятно
            </Button>
          )}
        />
      </div>
    );
  },
  args: {}
};

export const WithoutDescription: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [isOpen, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Открыть без описания</Button>
        <ModalAlert
          {...args}
          isOpen={isOpen}
          onClose={() => setOpen(false)}
          title='Простое предупреждение'
          actions={() => (
            <Button variant='contained' onClick={() => setOpen(false)}>
              ОК
            </Button>
          )}
        />
      </div>
    );
  },
  args: {}
};
