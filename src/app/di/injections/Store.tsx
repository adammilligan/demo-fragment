import { ReactNode } from 'react';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { persistor, setupStore } from '../../store/store';

interface IProps {
  children: ReactNode;
}

/**
 * Провайдер для Redux
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 */
export const Store = ({ children }: IProps) => {
  return (
    <Provider store={setupStore}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
};
