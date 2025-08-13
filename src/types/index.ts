export type TaskCategory = 'To Do' | 'In Progress' | 'Review' | 'Completed';
export type TimeFilter = '1 week' | '2 weeks' | '3 weeks' | 'All';

export interface Task {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  category: TaskCategory;
}