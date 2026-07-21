import { ReactNode } from 'react';

export interface ITab {
  title: string;
  Component?: ReactNode;
  nextTab?: number;
  count?: number;
}
