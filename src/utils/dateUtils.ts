import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addDays,
  subDays,
  differenceInDays
} from 'date-fns';

export const getMonthDays = (date: Date) => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  return eachDayOfInterval({ start: monthStart, end: monthEnd });
};

export const navigateMonth = (currentDate: Date, direction: 'next' | 'prev') => {
  return direction === 'next' ? addMonths(currentDate, 1) : subMonths(currentDate, 1);
};

export const formatDate = (date: Date, formatStr: string) => format(date, formatStr);

export const isToday = (date: Date) => isSameDay(date, new Date());

export const calculateDuration = (start: Date, end: Date) => differenceInDays(end, start) + 1;
export { eachDayOfInterval } from 'date-fns';