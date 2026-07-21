import { ReactNode } from 'react';

import {
  QueryClientProvider,
  QueryClient as TanstackQueryClient
} from '@tanstack/react-query';

const queryClient = new TanstackQueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false
    }
  }
});

interface IProps {
  children: ReactNode;
}

/**
 * Провайдер для QueryClient
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 */
export const QueryClient = ({ children }: IProps) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
