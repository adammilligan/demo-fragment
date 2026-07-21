import { styled, Tooltip, tooltipClasses, TooltipProps } from '@mui/material';

export const TooltipDark = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: '375px',
    boxShadow: theme.shadows[5],
    backgroundColor: theme.palette.custom.tooltip.dark
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.palette.custom.tooltip.dark
  }
}));
