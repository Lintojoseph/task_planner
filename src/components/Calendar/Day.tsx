// import React from 'react';
// import { useDrop } from 'react-dnd';
// import { format, isSameDay, addDays, differenceInDays } from 'date-fns';
// import TaskComponent from './Task';
// import { Task } from '../../types';


// interface DayProps {
//   day: Date;
//   tasks: Task[];
//   isToday: boolean;
//   onMouseDown: (day: Date) => void;
//   onMouseEnter: (day: Date) => void;
//   onMouseUp: () => void;
//   onTaskClick: (task: Task) => void;
//   onTaskMove: (taskId: string, newStartDate: Date) => void;
// }

// const DayComponent: React.FC<DayProps> = ({
//   day,
//   tasks,
//   isToday,
//   onMouseDown,
//   onMouseEnter,
//   onMouseUp,
//   onTaskClick,
//   onTaskMove
// }) => {
//   const [{ isOver }, drop] = useDrop(() => ({
//     accept: 'TASK',
//     drop: (item: { task: Task; day: Date }) => {
//       if (!isSameDay(item.day, day)) {
//         onTaskMove(item.task.id, addDays(day, differenceInDays(item.day, item.task.startDate)));
//       }
//     },
//     collect: (monitor) => ({
//       isOver: !!monitor.isOver(),
//     }),
//   }));
// const dropRef = React.useRef<HTMLDivElement>(null);
//   drop(dropRef);
//   return (
//     <div
//       ref={dropRef}
//       className={`day ${isToday ? 'today' : ''} ${isOver ? 'drop-over' : ''}`}
//       onMouseDown={() => onMouseDown(day)}
//       onMouseEnter={() => onMouseEnter(day)}
//       onMouseUp={onMouseUp}
//     >
//       <div className="day-number">{format(day, 'd')}</div>
//       <div className="day-tasks">
//         {tasks.map(task => (
//           <TaskComponent
//             key={`${task.id}-${day.getTime()}`}
//             task={task}
//             day={day}
//             onClick={() => onTaskClick(task)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DayComponent;
// src/components/Calendar/Day.tsx
import React from 'react';
import { useDrop } from 'react-dnd';
import { format, isSameDay } from 'date-fns';
import TaskComponent from './Task';
import { Task } from '../../types';

interface DayProps {
  day: Date;
  tasks: Task[];
  isToday: boolean;
  onMouseDown: (day: Date) => void;
  onMouseEnter: (day: Date) => void;
  onMouseUp: () => void;
  onTaskClick: (task: Task) => void;
  onTaskMove: (taskId: string, newStartDate: Date) => void;
  onTaskResize: (taskId: string, newEndDate: Date) => void;
}

const DayComponent: React.FC<DayProps> = ({
  day,
  tasks,
  isToday,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
  onTaskClick,
  onTaskMove,
  onTaskResize
}) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item: { task: Task; day: Date }) => {
      if (!isSameDay(item.day, day)) {
        onTaskMove(item.task.id, day);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const dropRef = React.useRef<HTMLDivElement>(null);
  drop(dropRef);

  return (
    <div
      ref={dropRef}
      className={`day ${isToday ? 'today' : ''} ${isOver ? 'drop-over' : ''}`}
      onMouseDown={() => onMouseDown(day)}
      onMouseEnter={() => onMouseEnter(day)}
      onMouseUp={onMouseUp}
    >
      <div className="day-number">{format(day, 'd')}</div>
      <div className="day-tasks">
        {tasks.map(task => (
          <TaskComponent
            key={`${task.id}-${day.getTime()}`}
            task={task}
            day={day}
            onClick={() => onTaskClick(task)}
            onResize={onTaskResize}
          />
        ))}
      </div>
    </div>
  );
};

export default DayComponent;