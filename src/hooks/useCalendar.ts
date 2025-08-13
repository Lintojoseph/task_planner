import { useState } from 'react';
import { getMonthDays, navigateMonth,eachDayOfInterval } from '../utils/dateUtils';

export const useCalendar = () => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedDays, setSelectedDays] = useState<Date[]>([]);
  const [isSelecting, setIsSelecting] = useState<boolean>(false);

  const daysInMonth = getMonthDays(currentDate);

  const nextMonth = () => setCurrentDate(navigateMonth(currentDate, 'next'));
  const prevMonth = () => setCurrentDate(navigateMonth(currentDate, 'prev'));

  const handleDayMouseDown = (day: Date) => {
    setIsSelecting(true);
    setSelectedDays([day]);
  };


// const handleDayMouseEnter = (day: Date) => {
//   if (isSelecting && selectedDays.length > 0) {
//     const startDay = selectedDays[0];
//     const allDays = eachDayOfInterval({
//       start: startDay < day ? startDay : day,
//       end: startDay < day ? day : startDay
//     });
//     setSelectedDays(allDays);
//   }
// };
// In useCalendar.ts
const handleDayMouseEnter = (day: Date) => {
  if (isSelecting && selectedDays.length > 0) {
    const startDay = selectedDays[0];
    const allDays = eachDayOfInterval({
      start: startDay < day ? startDay : day,
      end: startDay < day ? day : startDay
    });
    setSelectedDays(allDays);
  }
};

  const handleDayMouseUp = () => {
    if (isSelecting) {
      setIsSelecting(false);
    }
  };

  return {
    currentDate,
    daysInMonth,
    selectedDays,
    isSelecting,
    nextMonth,
    prevMonth,
    handleDayMouseDown,
    handleDayMouseEnter,
    handleDayMouseUp,
      setSelectedDays
  };
};