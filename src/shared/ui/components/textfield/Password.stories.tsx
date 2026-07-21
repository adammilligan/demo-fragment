import type { Meta, StoryObj } from '@storybook/react';
import { FormProvider, useForm } from 'react-hook-form';

import { TextFieldPassword } from './Password';

const meta: Meta<typeof TextFieldPassword> = {
  title: 'UI/Components/TextFieldPassword',
  component: TextFieldPassword,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  decorators: [
    Story => {
      const methods = useForm({
        defaultValues: {
          password: ''
        }
      });

      return (
        <FormProvider {...methods}>
          <Story />
        </FormProvider>
      );
    }
  ]
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithFormProvider: Story = {
  /**
   * Рендер
   */
  render: () => {
    const methods = useForm({
      defaultValues: {
        password: ''
      }
    });

    /**
     * Сабмит формы
     */
    const onSubmit = () => {};

    return (
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          style={{ width: '300px' }}
        >
          <TextFieldPassword />
          <button
            type='submit'
            style={{
              marginTop: '16px',
              padding: '8px 16px',
              background: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Отправить
          </button>
        </form>
      </FormProvider>
    );
  }
};

export const WithInitialValue: Story = {
  /**
   * Рендер компонента
   */
  render: () => {
    const methods = useForm({
      defaultValues: {
        password: 'initialPassword123'
      }
    });

    return (
      <FormProvider {...methods}>
        <TextFieldPassword />
      </FormProvider>
    );
  }
};
