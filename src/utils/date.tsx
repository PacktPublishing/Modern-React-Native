export const startOfDay = (date: Date) => {
  const normalizedDate = new Date(date);

  normalizedDate.setHours(0, 0, 0, 0);

  return normalizedDate;
};

export const addDays = (date: Date, days: number) => {
  const nextDate = new Date(date);

  nextDate.setDate(nextDate.getDate() + days);

  return startOfDay(nextDate);
};

export const isSameDay = (firstDate: Date, secondDate: Date) =>
  startOfDay(firstDate).getTime() === startOfDay(secondDate).getTime();
