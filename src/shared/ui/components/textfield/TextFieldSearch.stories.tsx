import { useState } from 'react';

import { Box, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react';

import { TextFieldSearch } from './TextFieldSearch';

const meta: Meta<typeof TextFieldSearch> = {
  title: 'UI/Components/TextFieldSearch',
  component: TextFieldSearch,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Значение поля поиска'
    },
    onSubmit: {
      action: 'submitted',
      description: 'Обработчик отправки'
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
    const [value, setValue] = useState('');
    return (
      <TextFieldSearch
        {...args}
        value={value}
        setValue={setValue}
        onSubmit={() => {}}
      />
    );
  },
  args: {}
};

export const WithValue: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [value, setValue] = useState('Пример поиска');
    return (
      <TextFieldSearch
        {...args}
        value={value}
        setValue={setValue}
        onSubmit={() => {}}
      />
    );
  },
  args: {}
};

export const WithCustomSubmit: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [value, setValue] = useState('');
    /**
     * Хэндер
     */
    const handleSubmit = () => {
      alert(`Поиск: "${value}"`);
    };

    return (
      <TextFieldSearch
        {...args}
        value={value}
        setValue={setValue}
        onSubmit={handleSubmit}
      />
    );
  },
  args: {}
};

export const Interactive: Story = {
  /**
   * Рендер компонента
   * @param args - параметры
   */
  render: args => {
    const [value, setValue] = useState('');
    const [searchResults, setSearchResults] = useState<string[]>([]);

    /**
     * Хэндлер
     */
    const handleSubmit = () => {
      if (value.trim()) {
        setSearchResults(prev => [...prev, value]);
        setValue('');
      }
    };

    return (
      <Box sx={{ width: '400px' }}>
        <TextFieldSearch
          {...args}
          value={value}
          setValue={setValue}
          onSubmit={handleSubmit}
        />
        {searchResults.length > 0 && (
          <Box sx={{ marginTop: '16px' }}>
            <Typography variant='h4'>Результаты поиска:</Typography>
            <ul>
              {searchResults.map((result, index) => (
                <li key={index}>{result}</li>
              ))}
            </ul>
          </Box>
        )}
      </Box>
    );
  },
  args: {}
};

export const MultipleSearchFields: Story = {
  /**
   * Рендер компонента
   */
  render: () => {
    const [value1, setValue1] = useState('');
    const [value2, setValue2] = useState('');

    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '400px'
        }}
      >
        <Box>
          <label>Поиск по названию:</label>
          <TextFieldSearch
            value={value1}
            setValue={setValue1}
            onSubmit={() => {}}
          />
        </Box>
        <Box>
          <label>Поиск по описанию:</label>
          <TextFieldSearch
            value={value2}
            setValue={setValue2}
            onSubmit={() => {}}
          />
        </Box>
      </Box>
    );
  }
};
