// import { useState, useEffect } from 'react';
// import { Task,TaskCategory } from '../types';
// import { loadTasksFromLocalStorage, saveTasksToLocalStorage,generateId } from '../utils/taskUtils';
// import { format, isSameDay, addDays, differenceInDays } from 'date-fns';

// export const useTasks = () => {
//   const [tasks, setTasks] = useState<Task[]>([]);

//   useEffect(() => {
//     setTasks(loadTasksFromLocalStorage());
//   }, []);

//   useEffect(() => {
//     saveTasksToLocalStorage(tasks);
//   }, [tasks]);

//   const createTask = (name: string, startDate: Date, endDate: Date, category: TaskCategory) => {
//     const newTask: Task = {
//       id: generateId(),
//       name,
//       startDate,
//       endDate,
//       category
//     };
//     setTasks([...tasks, newTask]);
//   };

//   const updateTask = (id: string, updates: Partial<Task>) => {
//     setTasks(tasks.map(task => 
//       task.id === id ? { ...task, ...updates } : task
//     ));
//   };

//   const moveTask = (id: string, newStartDate: Date) => {
//     setTasks(tasks.map(task => {
//       if (task.id === id) {
//         const duration = differenceInDays(task.endDate, task.startDate);
//         return {
//           ...task,
//           startDate: newStartDate,
//           endDate: addDays(newStartDate, duration)
//         };
//       }
//       return task;
//     }));
//   };

//   const resizeTask = (id: string, newStartDate: Date, newEndDate: Date) => {
//     setTasks(tasks.map(task => {
//       if (task.id === id) {
//         return {
//           ...task,
//           startDate: newStartDate,
//           endDate: newEndDate
//         };
//       }
//       return task;
//     }));
//   };

//   return {
//     tasks,
//     createTask,
//     updateTask,
//     moveTask,
//     resizeTask
//   };
// };
// src/hooks/useTasks.ts
import { useState, useEffect } from 'react';
import { Task, TaskCategory } from '../types';
import { loadTasksFromLocalStorage, saveTasksToLocalStorage } from '../utils/taskUtils';
import { addDays, differenceInDays } from 'date-fns';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(loadTasksFromLocalStorage());
  }, []);

  useEffect(() => {
    saveTasksToLocalStorage(tasks);
  }, [tasks]);

  const createTask = (name: string, startDate: Date, endDate: Date, category: TaskCategory) => {
    const newTask: Task = {
      id: generateId(),
      name,
      startDate,
      endDate,
      category
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const moveTask = (id: string, newStartDate: Date) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const duration = differenceInDays(task.endDate, task.startDate);
        return {
          ...task,
          startDate: newStartDate,
          endDate: addDays(newStartDate, duration)
        };
      }
      return task;
    }));
  };

  const resizeTask = (id: string, newEndDate: Date) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return {
          ...task,
          endDate: newEndDate
        };
      }
      return task;
    }));
  };

  return {
    tasks,
    createTask,
    updateTask,
    moveTask,
    resizeTask
  };
};

const generateId = () => Math.random().toString(36).substr(2, 9);