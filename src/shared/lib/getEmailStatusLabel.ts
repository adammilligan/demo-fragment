/**
 * Вернуть текст статуса электронной почты
 * @param email - подтверждённая почта
 * @param newEmail - неподтверждённая почта
 */
export const getEmailStatusLabel = (
  email: string | null,
  newEmail: string | null
): string => {
  if (newEmail) return `${newEmail} не подтверждена`;
  if (email) return `${email} подтверждена`;
  return 'Не указана';
};
