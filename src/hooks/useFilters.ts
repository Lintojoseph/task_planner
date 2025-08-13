import { useState } from 'react';
import { TaskCategory, TimeFilter } from '../types';

export const useFilters = () => {
  const [selectedCategories, setSelectedCategories] = useState<TaskCategory[]>([
    'To Do', 'In Progress', 'Review', 'Completed'
  ]);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleCategory = (category: TaskCategory) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  return {
    selectedCategories,
    timeFilter,
    searchQuery,
    toggleCategory,
    setTimeFilter,
    setSearchQuery
  };
};