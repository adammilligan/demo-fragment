import React from 'react';

import '@mui/material/styles';

interface CustomShape {
  borderL: string;
  borderM: string;
  borderS: string;
}

interface CustomGradientColors {
  secondary: string;
}

interface CustomColors {
  avatar: string;
  background: string;
  border: string;
  error: {
    background: string;
    dark: string;
  };
  success: {
    background: string;
  };
  tooltip: {
    dark: string;
  };
}

// Дополнение интерфейсов Material-UI
declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs2: true;
    xs3: true;
    xs4: true;
    sm2: true;
    md2: true;
    lg2: true;
    xl2: true;
  }

  interface Palette {
    gradients: CustomGradientColors;
    custom: CustomColors;
  }

  interface PaletteOptions {
    gradients: CustomGradientColors;
    custom: CustomColors;
  }

  interface Theme {
    shape: CustomShape;
  }

  interface ThemeOptions {
    shape?: CustomShape;
  }

  interface TypographyVariants {
    h7: React.CSSProperties;
    h8: React.CSSProperties;
    'chip/label': React.CSSProperties;
    'body/montserrat/12': React.CSSProperties;
    'body/montserrat/16': React.CSSProperties;
    'body/roboto/16': React.CSSProperties;
    'body/roboto/14': React.CSSProperties;
    'body/roboto/12': React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    h7?: React.CSSProperties;
    h8: React.CSSProperties;
    'chip/label': React.CSSProperties;
    'body/montserrat/12'?: React.CSSProperties;
    'body/roboto/16'?: React.CSSProperties;
    'body/roboto/14'?: React.CSSProperties;
    'body/roboto/12'?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    h7: true;
    h8: true;
    'chip/label': true;
    'body/montserrat/12': true;
    'body/montserrat/16': true;
    'body/roboto/16': true;
    'body/roboto/14': true;
    'body/roboto/12': true;
  }
}
