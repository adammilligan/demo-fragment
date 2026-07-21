import { List } from '@mui/material';

import { INavItem } from '../model/types';
import { NavItem } from './NavItem';

interface INavItemsProps {
  items: INavItem[];
  isExpanded: boolean;
}

/**
 * Компонент с рендером всех элементов сайдбара
 * @param root0 - пропсы
 * @param root0.items - элементы сайдбара
 * @param root0.isExpanded - является ли сайдбар расширенным
 */
export const NavItems = ({ items, isExpanded }: INavItemsProps) => {
  return (
    <List
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        alignItems: isExpanded ? 'flex-start' : 'center',
        overflow: 'hidden'
      }}
    >
      {items.map(item => (
        <NavItem {...item} key={item.path} isExpanded={isExpanded} />
      ))}
    </List>
  );
};
