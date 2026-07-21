import { ReactNode } from 'react';

import {
  alpha,
  Box,
  Stack,
  StackProps,
  SxProps,
  Tab,
  Tabs,
  Typography,
  useTheme
} from '@mui/material';
import { indigo, yellow } from '@mui/material/colors';
import { UrlUpdateType } from 'use-query-params';

import { ITab } from './types';

type TypeTabsVariants = 'default' | 'big' | 'small' | 'withCounter';

interface IProps<T extends string | number> {
  tabs: Record<T, ITab>;
  activeTab: T;
  setActiveTab: (tabIndex: T, option?: UrlUpdateType) => void;
  slotProps?: {
    contentWrapper?: StackProps;
    tabsWrapper?: StackProps;
  };
  contentAlignment?: 'start' | 'end' | 'center';
  renderActions?: () => ReactNode;
  styleVariant?: TypeTabsVariants;
  onChangeTabs?: () => void;
  tabsStyles?: SxProps;
  tabStyles?: SxProps;
  urlUpdateType?: UrlUpdateType;
  isShowCounterWhenZero?: boolean;
}

/**
 * Компонента отрисовки табов с контентом внутри
 * @param root0 - пропсы
 * @param root0.tabs - табы
 * @param root0.activeTab - активный таб
 * @param root0.setActiveTab - обработка переключения таба
 * @param root0.slotProps - Пропсы элементов табов
 * @param root0.contentAlignment - выравнивание контента таба
 * @param root0.styleVariant - вариант визуализации табов
 * @param root0.renderActions - вывод дополнительных действий
 * @param root0.onChangeTabs - опциональная ф-ия, выполняется при смене табов
 * @param root0.tabsStyles - стили для табов
 * @param root0.tabStyles - стили для таба
 * @param root0.urlUpdateType - Тип обновление url
 * @param root0.isShowCounterWhenZero - показывать ли счетчик когда количество равно 0
 */
export const MainTabs = <T extends string | number>({
  tabs,
  activeTab,
  setActiveTab,
  slotProps,
  renderActions = () => null,
  styleVariant = 'default',
  contentAlignment = 'center',
  tabsStyles,
  onChangeTabs,
  tabStyles,
  urlUpdateType,
  isShowCounterWhenZero = true
}: IProps<T>) => {
  const { palette, shape } = useTheme();

  const matchingTabsVariants: Record<TypeTabsVariants, SxProps> = {
    default: { width: '100%' },
    big: {
      width: { xs: '100%', md: '55%' },
      backgroundColor: 'white',
      borderRadius: shape.borderL,
      minHeight: '50px',
      '& .MuiTabs-indicator': {
        height: '100%',
        borderRadius: 0,
        backgroundColor: alpha(indigo[500], 0.12)
      }
    },
    small: {
      background: 'transparent',
      flexDirection: 'row',
      borderRadius: '100px',
      maxHeight: '40px',
      minWidth: '350px',
      '& .MuiTabs-indicator': {
        backgroundColor: 'rgba(239, 108, 0, 0.08)',
        borderRadius: '100px'
      }
    },
    withCounter: {
      width: 'auto',
      display: 'inline-flex',
      alignItems: 'center',
      background: 'transparent',
      flexDirection: 'row',
      borderRadius: '100px',
      maxHeight: '40px',
      '& .MuiTabs-indicator': {
        backgroundColor: 'rgba(239, 108, 0, 0.08)',
        borderRadius: '100px'
      }
    }
  };

  const matchingTabVariants: Record<TypeTabsVariants, SxProps> = {
    default: {},
    big: {
      fontSize: { xs: '14px', sm: '24px' },
      fontWeight: 600,
      borderRadius: 0,
      minHeight: '50px',
      padding: '10px 16px',
      color: palette.text.secondary,
      '&:hover': {
        backgroundColor: indigo[100]
      },
      '&.Mui-selected': {
        color: palette.primary.main
      }
    },
    small: {
      color: palette.text.secondary,
      borderRadius: '100px',
      fontSize: '16px',
      fontWeight: 500,
      padding: '7px 4px',
      '&:hover': {
        backgroundColor: 'rgba(239, 108, 0, 0.04)'
      },
      '&.Mui-selected': { color: yellow[900] }
    },
    withCounter: {
      display: 'flex',
      flexDirection: 'row',
      height: '40px',
      alignItems: 'center',
      justifyContent: 'center',
      color: palette.text.secondary,
      borderRadius: '100px',
      fontSize: '16px',
      fontWeight: 500,
      padding: '0 10px',
      '&:hover': {
        backgroundColor: 'rgba(239, 108, 0, 0.04)'
      },
      '&.Mui-selected': { color: yellow[900] }
    }
  };

  /**
   * Рендер таба со счетчиком
   * @param key - ключ
   * @param tab - данные таба
   */
  const renderTabWithCounter = (key: string, tab: ITab) => {
    const isShowCounter = !!(
      isShowCounterWhenZero ||
      (tab.count && tab.count > 0)
    );

    return (
      <Box display='flex' alignItems='center' gap={1}>
        {isShowCounter && (
          <Box
            borderRadius='100px'
            sx={{
              px: 1.5,
              display: 'flex',
              alignItems: 'center',
              height: 32,
              justifyContent: 'center',
              minWidth: 32,
              background:
                key === activeTab
                  ? 'radial-gradient(572.63% 182.49% at 96.25% -35.94%, #ffc061 0%, #ffa961 32%, #ff665c 100%);'
                  : alpha(palette.common.black, 0.3)
            }}
          >
            <Typography variant='h7' fontWeight={400} color='white'>
              {tab.count}
            </Typography>
          </Box>
        )}
        <Box>{tab.title}</Box>
      </Box>
    );
  };

  /**
   * Рендер таба
   */
  const renderTabs = () => (
    <Tabs
      sx={Object.assign({}, matchingTabsVariants[styleVariant], tabsStyles)}
      value={activeTab}
      variant={styleVariant === 'withCounter' ? 'standard' : 'fullWidth'}
      onChange={(_, value) => {
        if (onChangeTabs) onChangeTabs();
        setActiveTab(value, urlUpdateType);
      }}
    >
      {Object.entries(tabs).map(([key, tab]) => (
        <Tab
          sx={Object.assign({}, matchingTabVariants[styleVariant], tabStyles)}
          label={
            styleVariant === 'withCounter'
              ? renderTabWithCounter(key, tab as ITab)
              : (tab as ITab).title
          }
          key={key}
          value={key}
        />
      ))}
    </Tabs>
  );

  /**
   * Рендер компонента таба
   */
  const renderComponent = () =>
    tabs[activeTab]?.Component && (
      <Stack
        py={6}
        width='100%'
        {...slotProps?.contentWrapper}
        alignItems={contentAlignment}
      >
        {tabs[activeTab]?.Component}
      </Stack>
    );

  return (
    <>
      <Stack width='100%' {...slotProps?.tabsWrapper}>
        {renderTabs()}
        <Stack sx={{ flexDirection: 'row', gap: 4 }}>{renderActions()}</Stack>
      </Stack>

      {renderComponent()}
    </>
  );
};
