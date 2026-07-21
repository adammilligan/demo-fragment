import { ReactNode } from 'react';

interface IModalSlotProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export type TModalSlot = (props: IModalSlotProps) => ReactNode;
