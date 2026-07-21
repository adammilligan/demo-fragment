import { styled, Tooltip, tooltipClasses, TooltipProps } from '@mui/material';

export const TooltipLight = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.secondary.light,
    color: theme.palette.text.primary
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.palette.secondary.light
  }
}));
