import { ReactNode } from 'react';

import { SnackbarProvider } from 'notistack';

import { CustomAlert } from '@/shared/ui/components/alerts/CustomAlert';

import { ThemeProvider } from '@/app/theme/ThemeProvider';

interface IProps {
  children: ReactNode;
}

/**
 * Провайдер для темы
 * @param root0 Пропсы
 * @param root0.children Дочерние элементы
 */
export const Theme = ({ children }: IProps) => {
  return (
    <ThemeProvider>
      <SnackbarProvider
        maxSnack={3}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        Components={{ customAlert: CustomAlert }}
      >
        {children}
      </SnackbarProvider>
    </ThemeProvider>
  );
};
