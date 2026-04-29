/**
 * 🔒 Безопасное преобразование строки в число
 * предотвращает NaN в URL параметрах
 */
export const safeNumber = (value: string | null): number | null => {
  if (!value) return null;

  const num = Number(value);

  // ❗ защита от NaN
  if (isNaN(num)) return null;

  return num;
};