import {
  Breadcrumbs as MUIBreadcrumbs,
  Link as MUILink,
  Typography
} from '@mui/material';
import { Link as RouterLink, UIMatch, useMatches } from 'react-router-dom';

import { IHandle } from '@/shared/types/router';

interface IProps {
  customCrumbNames?: Record<string, string>;
}

/**
 * Хлебные крошки
 * Стилизованные через Material UI, функционал из react-router-dom
 * @param root0 - пропсы
 * @param root0.customCrumbNames - кастомные названия для маршрутов breadCrumbs
 */
export const Breadcrumbs = ({ customCrumbNames = {} }: IProps) => {
  const matches = useMatches() as UIMatch<unknown, IHandle>[];

  const crumbs = matches
    .filter(match => Boolean(match.handle?.crumb))
    .map(match => {
      const defaultCrumbName = match.handle.crumb.name;
      const customCrumbName = customCrumbNames[match.pathname];
      return {
        name: customCrumbName || defaultCrumbName,
        path: match.pathname
      };
    });

  const activeCrumbs = [...crumbs];
  const lastCrumb = activeCrumbs.pop();

  return (
    <MUIBreadcrumbs aria-label='breadcrumb'>
      {activeCrumbs.map(crumb => (
        <MUILink
          component={RouterLink}
          variant='body/roboto/14'
          to={crumb.path}
          key={crumb.path}
          underline='hover'
          color='inherit'
        >
          {crumb.name}
        </MUILink>
      ))}

      <Typography variant='body/roboto/14' color='textPrimary'>
        {lastCrumb?.name}
      </Typography>
    </MUIBreadcrumbs>
  );
};
