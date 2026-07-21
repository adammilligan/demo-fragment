import { Stack } from '@mui/material';

import { SIDEBAR_EXPANDED_WIDTH, SIDEBAR_WIDTH } from '@/shared/ui/constants';

import { useRole } from '@/entities/user';

import { LogoutButton } from '@/features/auth';

import { getNavItems } from '../model/getNavItems';
import { useSidebar } from '../model/useSidebar';
import { Logo } from './Logo';
import { NavItems } from './NavItems';
import { Overlay } from './Overlay';

/**
 * Боковое меню
 */
export const Sidebar = () => {
  const role = useRole();
  const { isExpanded, isLogoVisible, handleMouseEnter, handleMouseLeave } =
    useSidebar();
  const navItems = getNavItems(role);

  return (
    <>
      <Stack
        component='nav'
        position='fixed'
        left={0}
        top={0}
        width={isExpanded ? SIDEBAR_EXPANDED_WIDTH : SIDEBAR_WIDTH}
        height='100%'
        sx={{
          background: `linear-gradient(135deg, #242269 0%, #121533 25.5%, #121533 75%, #112d7a 100%)`,
          transition: 'width 0.5s ease-in-out',
          zIndex: 1100,
          overflow: 'hidden'
        }}
        alignItems='center'
        justifyContent='space-between'
        py={10}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Stack gap={4} sx={{ width: '100%', overflow: 'hidden' }}>
          <Logo isExpanded={isExpanded} isVisible={isLogoVisible} />
          <NavItems items={navItems} isExpanded={isExpanded} />
        </Stack>
        <Stack
          sx={{
            width: '100%',
            alignItems: isExpanded ? 'flex-start' : 'center'
          }}
        >
          <LogoutButton widthText={isExpanded} />
        </Stack>
      </Stack>
      <Overlay isVisible={isExpanded} />
    </>
  );
};
