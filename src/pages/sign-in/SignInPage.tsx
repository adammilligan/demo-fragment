import { Box, CircularProgress, Link, Stack, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import {
  FieldPath,
  FormProvider,
  SubmitHandler,
  useForm
} from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { FormPhone } from '@/shared/ui/components/react-hook-form-fields/Phone';
import { TextFieldPassword } from '@/shared/ui/components/textfield/Password';

import Logo from '@/shared/ui/icons/Logo.svg';

import { useCustomAlerts } from '@/shared/lib/alert';
import { handleErrors } from '@/shared/lib/errors';

import { API_URLS, apiWrapper } from '@/shared/api/main';

import { IErrorResponseData } from '@/shared/types/error';

import { ROUTES } from '@/shared/constants';

import {
  ISuccessLoginResponse,
  NoAccountLink,
  useLogin
} from '@/entities/user';

import { LayoutAuth } from '@/widgets/layouts';

interface IForm {
  phone: string;
  password: string;
}

/**
 * Страница входа в приложение
 */
export const SignInPage = () => {
  const { showCustomAlert } = useCustomAlerts();

  const { login } = useLogin();
  const navigate = useNavigate();

  const methods = useForm<IForm>();
  const {
    handleSubmit,
    setError,
    watch,
    formState: { isValid, isSubmitting }
  } = methods;

  /**
   * Сабмит формы
   * @param data Данные формы
   */
  const onSubmit: SubmitHandler<IForm> = async data => {
    const response = await apiWrapper.post<
      ISuccessLoginResponse,
      IErrorResponseData
    >(API_URLS.auth.sign_in, data);

    if (response.ok) {
      login(response.data);
      navigate(ROUTES.root);
    } else {
      const { modelErrors, mainError } = handleErrors(response, 'user');

      const errors = Object.entries(modelErrors || {});

      errors.forEach(([key, value]) => {
        setError(key as FieldPath<IForm>, { message: value });
      });

      if (errors.length === 0) {
        showCustomAlert(mainError, { severity: 'error' });
      }
    }
  };

  const phone = watch('phone') || '';

  return (
    <LayoutAuth>
      <Logo />

      <FormProvider {...methods}>
        <Stack
          width={400}
          gap={8}
          component='form'
          onSubmit={handleSubmit(onSubmit)}
        >
          <Typography variant='h4' color='white'>
            Вход
          </Typography>

          <Stack gap={4}>
            <FormPhone />
            <TextFieldPassword />
          </Stack>

          <Stack gap={2}>
            <Button
              color='secondary'
              size='large'
              variant='contained'
              type='submit'
              disabled={isSubmitting || !isValid}
              sx={{ height: 50 }}
            >
              {isSubmitting ? <CircularProgress size={16} /> : 'Далее'}
            </Button>
            <Link
              onClick={() =>
                navigate(ROUTES.auth.password_recovery, {
                  state: { phone: `+${phone}` }
                })
              }
              sx={{
                height: 50,
                color: 'white',
                textDecoration: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              Не помню пароль
            </Link>
          </Stack>
        </Stack>
      </FormProvider>

      <NoAccountLink />

      <Box height={108} />
    </LayoutAuth>
  );
};
