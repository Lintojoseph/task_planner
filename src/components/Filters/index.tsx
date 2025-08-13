
import React from 'react';
import { TaskCategory, TimeFilter } from '../../types';

interface FiltersProps {
  selectedCategories: TaskCategory[];
  timeFilter: TimeFilter;
  onCategoryToggle: (category: TaskCategory) => void;
  onTimeFilterChange: (filter: TimeFilter) => void;
}

const Filters: React.FC<FiltersProps> = ({
  selectedCategories,
  timeFilter,
  onCategoryToggle,
  onTimeFilterChange
}) => {
  return (
    <div className="filters-panel">
      <div className="filter-section">
        <h5>Category Filters</h5>
        {(['To Do', 'In Progress', 'Review', 'Completed'] as TaskCategory[]).map(category => (
          <div key={category} className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id={`category-${category}`}
              checked={selectedCategories.includes(category)}
              onChange={() => onCategoryToggle(category)}
            />
            <label className="form-check-label" htmlFor={`category-${category}`}>
              {category}
            </label>
          </div>
        ))}
      </div>

      <div className="filter-section">
        <h5>Time Filters</h5>
        {(['1 week', '2 weeks', '3 weeks', 'All'] as TimeFilter[]).map(filter => (
          <div key={filter} className="form-check">
            <input
              className="form-check-input"
              type="radio"
              name="timeFilter"
              id={`time-${filter}`}
              checked={timeFilter === filter}
              onChange={() => onTimeFilterChange(filter)}
            />
            <label className="form-check-label" htmlFor={`time-${filter}`}>
              {filter}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Filters;