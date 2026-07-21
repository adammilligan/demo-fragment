import { CardMedia, SxProps, Theme } from '@mui/material';

import AvatarIcon from '@/shared/ui/icons/Avatar.webp';
import AvatarManIcon from '@/shared/ui/icons/AvatarMan.webp';
import AvatarWomanIcon from '@/shared/ui/icons/AvatarWoman.webp';

interface IProps {
  photo: string;
  gender?: string | null;
  styles?: SxProps<Theme>;
}

/**
 * Аватар пользователя с заглушками
 * @param root0 - пропсы
 * @param root0.photo - Фото пользователя
 * @param root0.gender - Гендер пользователя
 * @param root0.styles - стили
 */
export const UserAvatarWithPlaceholder = ({
  photo,
  gender,
  styles
}: IProps) => {
  let avatarImage = AvatarIcon;

  if (photo) {
    avatarImage = photo;
  } else if (gender) {
    avatarImage = gender === 'male' ? AvatarManIcon : AvatarWomanIcon;
  }

  return (
    <CardMedia
      component='img'
      sx={{ height: '100%', width: '100%', objectFit: 'cover', ...styles }}
      image={avatarImage}
      alt='Картинка с аватаркой'
    />
  );
};
