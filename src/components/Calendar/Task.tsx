// import React from 'react';
// import { useDrag } from 'react-dnd';
// import { Task } from '../../types';
// import { isSameDay } from 'date-fns';

// interface TaskProps {
//   task: Task;
//   day: Date;
//   onClick: () => void;
// }

// const TaskComponent: React.FC<TaskProps> = ({ task, day, onClick }) => {
//   const [{ isDragging }, drag] = useDrag(() => ({
//     type: 'TASK',
//     item: { task, day },
//     collect: (monitor) => ({
//       isDragging: !!monitor.isDragging(),
//     }),
//   }));

//   const isStart = isSameDay(day, task.startDate);
//   const isEnd = isSameDay(day, task.endDate);
//   const dragRef = React.useRef<HTMLDivElement>(null);
//  drag(dragRef);

//   return (
//     <div
//       ref={dragRef}
//       className={`task ${task.category.replace(' ', '-').toLowerCase()} ${isDragging ? 'dragging' : ''}`}
//       onClick={onClick}
//     >
//       {(isStart || isEnd) && (
//         <div className="task-handle">
//           {isStart && <div className="handle-left" />}
//           {isEnd && <div className="handle-right" />}
//         </div>
//       )}
//       {isStart && task.name}
//     </div>
//   );
// };

// export default TaskComponent;
// src/components/Calendar/Task.tsx
// import React, { useRef } from 'react';
// import { useDrag } from 'react-dnd';
// import { isSameDay } from 'date-fns';
// import { Task } from '../../types';

// interface TaskProps {
//   task: Task;
//   day: Date;
//   onClick: () => void;
//   onResize: (taskId: string, newEndDate: Date) => void;
// }

// const TaskComponent: React.FC<TaskProps> = ({ task, day, onClick, onResize }) => {
//   const [{ isDragging }, drag] = useDrag(() => ({
//     type: 'TASK',
//     item: { task, day },
//     collect: (monitor) => ({
//       isDragging: !!monitor.isDragging(),
//     }),
//   }));

//   const isStart = isSameDay(day, task.startDate);
//   const isEnd = isSameDay(day, task.endDate);
//   const dragRef = useRef<HTMLDivElement>(null);
//   drag(dragRef);

//   const handleResizeMouseDown = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     const startX = e.clientX;
//     const startDate = task.endDate;
//     const dayWidth = dragRef.current?.parentElement?.offsetWidth || 1;

//     const handleMouseMove = (moveEvent: MouseEvent) => {
//       const deltaX = moveEvent.clientX - startX;
//       const daysToAdd = Math.round(deltaX / dayWidth);
//       if (daysToAdd !== 0) {
//         const newEndDate = new Date(startDate);
//         newEndDate.setDate(newEndDate.getDate() + daysToAdd);
//         onResize(task.id, newEndDate);
//       }
//     };

//     const handleMouseUp = () => {
//       document.removeEventListener('mousemove', handleMouseMove);
//       document.removeEventListener('mouseup', handleMouseUp);
//     };

//     document.addEventListener('mousemove', handleMouseMove);
//     document.addEventListener('mouseup', handleMouseUp);
//   };

//   return (
//     <div
//       ref={dragRef}
//       className={`task ${task.category.replace(' ', '-').toLowerCase()} ${isDragging ? 'dragging' : ''}`}
//       onClick={onClick}
//     >
//       {(isStart || isEnd) && (
//         <div className="task-handle">
//           {isStart && <div className="handle-left" />}
//           {isEnd && (
//             <div 
//               className="handle-right"
//               onMouseDown={handleResizeMouseDown}
//             />
//           )}
//         </div>
//       )}
//       {isStart && task.name}
//     </div>
//   );
// };

// export default TaskComponent;
import React, { useRef } from 'react';
import { useDrag } from 'react-dnd';
import { isSameDay } from 'date-fns';
import { Task } from '../../types';

interface TaskProps {
  task: Task;
  day: Date;
  onClick: () => void;
  onResize: (taskId: string, newEndDate: Date) => void;
}

const TaskComponent: React.FC<TaskProps> = ({ task, day, onClick, onResize }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { task, day },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const isStart = isSameDay(day, task.startDate);
  const isEnd = isSameDay(day, task.endDate);
  const dragRef = useRef<HTMLDivElement>(null);
  const taskContentRef = useRef<HTMLDivElement>(null);
  
  // Apply drag to the entire task content except resize handles
  drag(taskContentRef);

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    const startX = e.clientX;
    const startDate = task.endDate;
    const dayWidth = dragRef.current?.parentElement?.offsetWidth || 1;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const daysToAdd = Math.round(deltaX / dayWidth);
      if (daysToAdd !== 0) {
        const newEndDate = new Date(startDate);
        newEndDate.setDate(newEndDate.getDate() + daysToAdd);
        if (newEndDate > task.startDate) {
          onResize(task.id, newEndDate);
        }
      }
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleTaskClick = (e: React.MouseEvent) => {
    if (!(e.target as HTMLElement).classList.contains('handle-right')) {
      onClick();
    }
  };

  return (
    <div
      ref={dragRef}
      className={`task-container ${isDragging ? 'dragging' : ''}`}
    >
      <div
        ref={taskContentRef}
        className={`task ${task.category.replace(' ', '-').toLowerCase()}`}
        onClick={handleTaskClick}
      >
        {(isStart || isEnd) && (
          <div className="task-handle">
            {isStart && <div className="handle-left" />}
            {isEnd && (
              <div 
                className="handle-right"
                onMouseDown={handleResizeMouseDown}
              />
            )}
          </div>
        )}
        {isStart && <span className="task-name">{task.name}</span>}
      </div>
    </div>
  );
};

export default TaskComponent;