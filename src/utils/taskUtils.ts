import { Task,TaskCategory, TimeFilter} from '../types';
import { format, isSameDay, addDays, differenceInDays } from 'date-fns';

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const saveTasksToLocalStorage = (tasks: Task[]) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

export const loadTasksFromLocalStorage = (): Task[] => {
  const savedTasks = localStorage.getItem('tasks');
  if (savedTasks) {
    const parsedTasks = JSON.parse(savedTasks);
    return parsedTasks.map((task: any) => ({
      ...task,
      startDate: new Date(task.startDate),
      endDate: new Date(task.endDate)
    }));
  }
  return [];
};

export const filterTasks = (
  tasks: Task[],
  selectedCategories: TaskCategory[],
  timeFilter: TimeFilter,
  searchQuery: string
) => {
  return tasks.filter(task => {
    // Category filter
    const categoryMatch = selectedCategories.includes(task.category);
    
    // Time filter
    let timeMatch = true;
    if (timeFilter !== 'All') {
      const weeks = parseInt(timeFilter);
      const cutoffDate = addDays(new Date(), weeks * 7);
      timeMatch = task.endDate <= cutoffDate;
    }
    
    // Search filter
    const searchMatch = task.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    return categoryMatch && timeMatch && searchMatch;
  });
};