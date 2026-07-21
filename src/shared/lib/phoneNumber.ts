/**
 * Форматирует номер телефона
 * @param phone Номерт телефона
 * @example 79998887766 --> 7 999 888 77 66
 */
export const formatPhoneNumber = (phone: string): string => {
  const newPhone = phone;

  return newPhone.replace(
    /^(\d)(\d{3})(\d{3})(\d{2})(\d{2})$/,
    '$1 $2 $3 $4 $5'
  );
};
