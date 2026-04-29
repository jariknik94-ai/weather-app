// Форматирование даты в формат 15/06
export const formatDate = (date: string): string => {
  const d = new Date(date);
  return `${d.getDate()}/${d.getMonth() + 1}`;
};