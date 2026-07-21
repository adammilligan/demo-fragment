import EditIcon from '@mui/icons-material/Edit';
import { Box, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { useCustomAlerts } from '@/shared/lib/alert';

import { ActionsMenu } from './ActionsMenu';

const meta: Meta<typeof ActionsMenu> = {
  title: 'UI/Components/ActionsMenu',
  component: ActionsMenu,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    editLink: {
      control: 'text',
      description: 'Ссылка на редактирование'
    },
    menuPosition: {
      control: 'select',
      options: ['top', 'bottom'],
      description: 'Позиция меню'
    },
    onCopy: {
      action: 'copied',
      description: 'Обработчик копирования'
    },
    onComplete: {
      action: 'completed',
      description: 'Обработчик завершения'
    },
    onResume: {
      action: 'resumed',
      description: 'Обработчик возобновления'
    },
    onShare: {
      action: 'shared',
      description: 'Обработчик поделиться'
    },
    onDelete: {
      action: 'deleted',
      description: 'Обработчик удаления'
    },
    onChange: {
      action: 'changed',
      description: 'Обработчик изменения'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const { showCustomAlert } = useCustomAlerts();

export const Default: Story = {
  args: {
    menuPosition: 'bottom',
    /**
     * Копирование
     */
    onCopy: () => showCustomAlert('Скопировано', { severity: 'info' }),
    /**
     * Удаление
     */
    onDelete: () => showCustomAlert('Удалено', { severity: 'warning' }),
    /**
     * Поделиться
     */
    onShare: () =>
      showCustomAlert('Ссылка скопирована', { severity: 'success' })
  },
  decorators: [
    Story => (
      <Box
        sx={{
          position: 'relative',
          width: '300px',
          height: '200px',
          background: '#f5f5f5',
          border: '1px solid #ccc',
          borderRadius: '8px',
          padding: '16px'
        }}
      >
        <Typography variant='h5' color='black'>
          Карточка с меню действий
        </Typography>
        <Typography variant='body1' color='black'>
          Нажмите на кнопку с тремя точками в правом верхнем углу
        </Typography>
        <Story />
      </Box>
    )
  ]
};

export const FullOptions: Story = {
  args: {
    menuPosition: 'top',
    editLink: '/edit/123',
    /**
     * Копирование
     */
    onCopy: () => showCustomAlert('Скопировано', { severity: 'info' }),
    /**
     * Завершение
     */
    onComplete: () => showCustomAlert('Завершено', { severity: 'success' }),
    /**
     * Возобновление
     */
    onResume: () => showCustomAlert('Возобновлено', { severity: 'info' }),
    /**
     * Поделиться
     */
    onShare: () =>
      showCustomAlert('Ссылка скопирована', { severity: 'success' }),
    /**
     * Удаление
     */
    onDelete: () => showCustomAlert('Удалено', { severity: 'warning' }),
    /**
     * Замена
     */
    onChange: () => showCustomAlert('Заменить', { severity: 'info' }),
    otherOptions: [
      {
        icon: <EditIcon />,
        text: 'Дублировать',
        /**
         * Дублирование
         */
        onClick: () => showCustomAlert('Дублирование', { severity: 'info' })
      }
    ]
  },
  decorators: [
    Story => (
      <Box
        sx={{
          position: 'relative',
          width: '300px',
          height: '200px',
          background: '#f5f5f5',
          border: '1px solid #ccc',
          borderRadius: '8px',
          padding: '16px'
        }}
      >
        <Typography variant='h5' color='black'>
          Карточка со всеми опциями
        </Typography>
        <Typography variant='body1' color='black'>
          Меню содержит все возможные действия
        </Typography>
        <Story />
      </Box>
    )
  ]
};

export const MultipleCards: Story = {
  /**
   * Рендер компонента
   */
  render: () => (
    <Box sx={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Box
        sx={{
          position: 'relative',
          width: '200px',
          height: '150px',
          background: '#e3f2fd',
          border: '1px solid #2196F3',
          borderRadius: '8px',
          padding: '12px'
        }}
      >
        <Typography variant='h5' color='black'>
          Карточка 1
        </Typography>
        <Typography variant='body1' color='black'>
          Стандартное меню
        </Typography>
        <ActionsMenu
          menuPosition='bottom'
          onCopy={() => showCustomAlert('Копирование 1', { severity: 'info' })}
          onDelete={() =>
            showCustomAlert('Удаление 1', { severity: 'warning' })
          }
        />
      </Box>

      <Box
        sx={{
          position: 'relative',
          width: '200px',
          height: '150px',
          background: '#f3e5f5',
          border: '1px solid #9c27b0',
          borderRadius: '8px',
          padding: '12px'
        }}
      >
        <Typography variant='h5' color='black'>
          Карточка 2
        </Typography>
        <Typography variant='body1' color='black'>
          С редактированием
        </Typography>
        <ActionsMenu
          menuPosition='top'
          editLink='/edit/456'
          onCopy={() => showCustomAlert('Копирование 2', { severity: 'info' })}
          onShare={() =>
            showCustomAlert('Поделиться 2', { severity: 'success' })
          }
        />
      </Box>

      <Box
        sx={{
          position: 'relative',
          width: '200px',
          height: '150px',
          background: '#e8f5e8',
          border: '1px solid #4caf50',
          borderRadius: '8px',
          padding: '12px'
        }}
      >
        <Typography variant='h5' color='black'>
          Карточка 3
        </Typography>
        <Typography variant='body1' color='black'>
          С управлением состоянием
        </Typography>
        <ActionsMenu
          menuPosition='bottom'
          onComplete={() =>
            showCustomAlert('Завершить 3', { severity: 'success' })
          }
          onResume={() =>
            showCustomAlert('Возобновить 3', { severity: 'info' })
          }
          onDelete={() =>
            showCustomAlert('Удаление 3', { severity: 'warning' })
          }
        />
      </Box>
    </Box>
  )
};
