// import React from 'react';
// import { format,isSameDay } from 'date-fns';
// import DayComponent from './Day';
// import { Task } from '../../types';

// interface CalendarProps {
//   currentDate: Date;
//   daysInMonth: Date[];
//   tasks: Task[];
//   onDayMouseDown: (day: Date) => void;
//   onDayMouseEnter: (day: Date) => void;
//   onDayMouseUp: () => void;
//   onTaskClick: (task: Task) => void;
//   onTaskMove: (taskId: string, newStartDate: Date) => void;
// }

// const Calendar: React.FC<CalendarProps> = ({
//   currentDate,
//   daysInMonth,
//   tasks,
//   onDayMouseDown,
//   onDayMouseEnter,
//   onDayMouseUp,
//   onTaskClick,
//   onTaskMove
// }) => {
//   return (
//     <>
//       <div className="weekdays">
//         {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
//           <div key={day} className="weekday text-center">
//             {day}
//           </div>
//         ))}
//       </div>

//       <div className="calendar-grid">
//         {daysInMonth.map(day => {
//           const dayTasks = tasks.filter(task => 
//             day >= task.startDate && day <= task.endDate
//           );
          
//           return (
//             <DayComponent
//               key={day.getTime()}
//               day={day}
//               tasks={dayTasks}
//               isToday={isSameDay(day, new Date())}
//               onMouseDown={onDayMouseDown}
//               onMouseEnter={onDayMouseEnter}
//               onMouseUp={onDayMouseUp}
//               onTaskClick={onTaskClick}
//               onTaskMove={onTaskMove}
//             />
//           );
//         })}
//       </div>
//     </>
//   );
// };

// export default Calendar;
// src/components/Calendar/index.tsx
import React from 'react';
import { isSameDay } from 'date-fns';
import DayComponent from './Day';
import { Task } from '../../types';

interface CalendarProps {
  currentDate: Date;
  daysInMonth: Date[];
  tasks: Task[];
  onDayMouseDown: (day: Date) => void;
  onDayMouseEnter: (day: Date) => void;
  onDayMouseUp: () => void;
  onTaskClick: (task: Task) => void;
  onTaskMove: (taskId: string, newStartDate: Date) => void;
  onTaskResize: (taskId: string, newEndDate: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({
  currentDate,
  daysInMonth,
  tasks,
  onDayMouseDown,
  onDayMouseEnter,
  onDayMouseUp,
  onTaskClick,
  onTaskMove,
  onTaskResize
}) => {
  return (
    <>
      <div className="weekdays">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="weekday text-center">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid">
        {daysInMonth.map(day => {
          const dayTasks = tasks.filter(task => 
            day >= task.startDate && day <= task.endDate
          );
          
          return (
            <DayComponent
              key={day.getTime()}
              day={day}
              tasks={dayTasks}
              isToday={isSameDay(day, new Date())}
              onMouseDown={onDayMouseDown}
              onMouseEnter={onDayMouseEnter}
              onMouseUp={onDayMouseUp}
              onTaskClick={onTaskClick}
              onTaskMove={onTaskMove}
              onTaskResize={onTaskResize}
            />
          );
        })}
      </div>
    </>
  );
};

export default Calendar;