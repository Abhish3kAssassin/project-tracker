export const formatDateInput = (date: Date) => date.toISOString().slice(0, 10);

export const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const daysBetween = (a: Date, b: Date) => {
  const ms = 24 * 60 * 60 * 1000;
  return Math.floor((a.setHours(0, 0, 0, 0) - b.setHours(0, 0, 0, 0)) / ms);
};

export const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
export const endOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0);

export const addDays = (date: Date, days: number) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const humanDueLabel = (dueDate: string) => {
  const today = new Date();
  const due = new Date(dueDate);
  const delta = daysBetween(today, due);

  if (sameDay(today, due)) {
    return { label: 'Due Today', tone: 'today' as const };
  }

  if (delta > 7) {
    return { label: `${delta} days overdue`, tone: 'overdue' as const };
  }

  if (delta > 0) {
    return { label: due.toLocaleDateString(), tone: 'overdue' as const };
  }

  return { label: due.toLocaleDateString(), tone: 'normal' as const };
};
