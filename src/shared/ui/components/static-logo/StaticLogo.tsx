import { Stack, Typography } from '@mui/material';

import ALogo from '@/shared/ui/icons/ALogoGradient.svg';

interface IStaticLogoProps {
  isExpanded?: boolean;
}

/**
 * Статичный компонент логотипа с градиентным текстом
 * @param root0 пропсы
 * @param root0.isExpanded - показывать ли текст рядом с логотипом
 */
export const StaticLogo = ({ isExpanded = true }: IStaticLogoProps) => {
  return (
    <Stack
      direction='row'
      alignItems='center'
      sx={{
        justifyContent: 'center',
        height: 41,
        marginBottom: 1,
        width: '100%'
      }}
    >
      <Stack
        direction='row'
        alignItems='center'
        sx={{
          width: 'auto',
          justifyContent: 'center',
          gap: 1,
          height: '100%'
        }}
      >
        <ALogo
          style={{
            width: 28,
            height: 41,
            display: 'flex',
            alignItems: 'center'
          }}
        />
        {isExpanded && (
          <Typography
            variant='h4'
            sx={{
              display: 'flex',
              gap: 0.5,
              alignItems: 'center',
              lineHeight: 1,
              height: '100%',
              marginTop: '-2px',
              background:
                'linear-gradient(90deg, #ff665c 0%, #ff865f 30%, #fe9060 50%, #fb8c5e 65%, #ffb060 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '0.1em'
            }}
          >
            ктёр
          </Typography>
        )}
      </Stack>
    </Stack>
  );
};
