import { ButtonProps } from '@mui/material';

import { ButtonWithLoader } from '../button/WithLoader';

interface IBaseActionButtonProps extends ButtonProps {
  width?: number;
  marginLeft?: string;
  isLoading?: boolean;
}

interface IProps {
  primaryAction: {
    text: string;
    onClick: () => void;
    props?: IBaseActionButtonProps;
  };
  secondaryAction: {
    text: string;
    onClick: () => void;
    props?: IBaseActionButtonProps;
  };
}

/**
 * Компонент для кнопок действий в модальных окнах
 * @param root0 - пропсы
 * @param root0.primaryAction - пропсы для первой кнопки
 * @param root0.secondaryAction - пропсы для второй кнопки
 */
export const ModalBaseActions = ({
  primaryAction,
  secondaryAction
}: IProps) => {
  const defaultButtonWidth = 210;
  const defaultMarginLeft = '0 !important';

  /**
   * Отрисовка первой кнопки
   */
  const renderFirstButton = () => (
    <ButtonWithLoader
      isLoading={primaryAction.props?.isLoading}
      variant='text'
      onClick={primaryAction.onClick}
      sx={{
        width: primaryAction.props?.width || defaultButtonWidth,
        ...primaryAction.props?.sx
      }}
      size='large'
      {...primaryAction.props}
    >
      {primaryAction.text}
    </ButtonWithLoader>
  );

  /**
   * Отрисовка второй кнопки
   */
  const renderSecondButton = () => (
    <ButtonWithLoader
      isLoading={secondaryAction.props?.isLoading}
      variant='contained'
      onClick={secondaryAction.onClick}
      sx={{
        width: secondaryAction.props?.width || defaultButtonWidth,
        p: 0,
        ml: secondaryAction.props?.marginLeft || defaultMarginLeft,
        ...secondaryAction.props?.sx
      }}
      size='large'
      {...secondaryAction.props}
    >
      {secondaryAction.text}
    </ButtonWithLoader>
  );

  return (
    <>
      {renderFirstButton()}
      {renderSecondButton()}
    </>
  );
};
