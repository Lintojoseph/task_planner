
// import React from 'react';
// import { DndProvider } from 'react-dnd';
// import { HTML5Backend } from 'react-dnd-html5-backend';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './styles.scss';
// import { Task, TaskCategory } from './types';
// import Header from './components/Header';
// import Calendar from './components/Calendar';
// import Filters from './components/Filters';
// import TaskModal from './components/Modals/TaskModal';
// import { useCalendar } from './hooks/useCalendar';
// import { useTasks } from './hooks/useTasks';
// import { useFilters } from './hooks/useFilters';
// import { filterTasks } from './utils/taskUtils';

// const App: React.FC = () => {
//   const {
//     currentDate,
//     daysInMonth,
//     selectedDays,
//     isSelecting,
//     nextMonth,
//     prevMonth,
//     handleDayMouseDown,
//     handleDayMouseEnter,
//     handleDayMouseUp,
//     setSelectedDays
//   } = useCalendar();

//   const {
//     tasks,
//     createTask,
//     updateTask,
//     moveTask,
//     resizeTask
//   } = useTasks();

//   const {
//     selectedCategories,
//     timeFilter,
//     searchQuery,
//     toggleCategory,
//     setTimeFilter,
//     setSearchQuery
//   } = useFilters();

//   const [showTaskModal, setShowTaskModal] = React.useState(false);
//   const [editingTask, setEditingTask] = React.useState<Task | null>(null);

//   const filteredTasks = filterTasks(tasks, selectedCategories, timeFilter, searchQuery);

//   const handleTaskSubmit = (name: string, category: TaskCategory) => {
//     if (editingTask) {
//       updateTask(editingTask.id, { name, category });
//     } else if (selectedDays.length > 0) {
//       createTask(name, selectedDays[0], selectedDays[selectedDays.length - 1], category);
//     }
//     setEditingTask(null);
//     setSelectedDays([]);
//   };
  
//   return (
//     <DndProvider backend={HTML5Backend}>
//       <div className="month-view-task-planner">
//         <div className="layout-container">
//           {/* Left sidebar */}
//           <div className="sidebar">
//             <Header
//               currentDate={currentDate}
//               onPrevMonth={prevMonth}
//               onNextMonth={nextMonth}
//             />
            
//             <div className="search-container mb-3">
//               <input
//                 type="text"
//                 className="form-control"
//                 placeholder="Search tasks..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//             </div>

//             <Filters
//               selectedCategories={selectedCategories}
//               timeFilter={timeFilter}
//               onCategoryToggle={toggleCategory}
//               onTimeFilterChange={setTimeFilter}
//             />
//           </div>

//           {/* Main calendar */}
//           <div className="calendar-area">
//             <Calendar
//               currentDate={currentDate}
//               daysInMonth={daysInMonth}
//               tasks={filteredTasks}
//               onDayMouseDown={handleDayMouseDown}
//               onDayMouseEnter={handleDayMouseEnter}
//               onDayMouseUp={handleDayMouseUp}
//               onTaskClick={(task) => {
//                 setEditingTask(task);
//                 setShowTaskModal(true);
//               }}
//               onTaskMove={moveTask}
//             />
//           </div>
//         </div>

//         <TaskModal
//           show={showTaskModal || (isSelecting && selectedDays.length > 0)}
//           onHide={() => {
//             setShowTaskModal(false);
//             setEditingTask(null);
//             setSelectedDays([]);
//           }}
//           task={editingTask || undefined}
//           selectedDays={selectedDays}
//           onSubmit={handleTaskSubmit}
//         />
//       </div>
//     </DndProvider>
//   );
// };

// export default App;
// src/App.tsx
import React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles.scss';
import { Task, TaskCategory } from './types';
import Header from './components/Header';
import Calendar from './components/Calendar';
import Filters from './components/Filters';
import TaskModal from './components/Modals/TaskModal';
import { useCalendar } from './hooks/useCalendar';
import { useTasks } from './hooks/useTasks';
import { useFilters } from './hooks/useFilters';
import { filterTasks } from './utils/taskUtils';

const App: React.FC = () => {
  const {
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
  } = useCalendar();

  const {
    tasks,
    createTask,
    updateTask,
    moveTask,
    resizeTask
  } = useTasks();

  const {
    selectedCategories,
    timeFilter,
    searchQuery,
    toggleCategory,
    setTimeFilter,
    setSearchQuery
  } = useFilters();

  const [showTaskModal, setShowTaskModal] = React.useState(false);
  const [editingTask, setEditingTask] = React.useState<Task | null>(null);

  const filteredTasks = filterTasks(tasks, selectedCategories, timeFilter, searchQuery);

  // const handleTaskSubmit = (name: string, category: TaskCategory) => {
  //   if (editingTask) {
  //     updateTask(editingTask.id, { name, category });
  //   } else if (selectedDays.length > 0) {
  //     createTask(name, selectedDays[0], selectedDays[selectedDays.length - 1], category);
  //   }
  //   setEditingTask(null);
  //   setSelectedDays([]);
  // };
  const handleTaskSubmit = (name: string, category: TaskCategory) => {
  if (editingTask) {
    updateTask(editingTask.id, { name, category });
  } else if (selectedDays.length > 0) {
    // Ensure we're using the correct start and end dates
    const startDate = selectedDays[0] < selectedDays[selectedDays.length - 1] 
      ? selectedDays[0] 
      : selectedDays[selectedDays.length - 1];
    const endDate = selectedDays[0] < selectedDays[selectedDays.length - 1]
      ? selectedDays[selectedDays.length - 1]
      : selectedDays[0];
    
    createTask(name, startDate, endDate, category);
  }
  setEditingTask(null);
  setSelectedDays([]);
};

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="month-view-task-planner">
        <div className="layout-container">
          {/* Left sidebar */}
          <div className="sidebar">
            <Header
              currentDate={currentDate}
              onPrevMonth={prevMonth}
              onNextMonth={nextMonth}
            />
            
            <div className="search-container mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Filters
              selectedCategories={selectedCategories}
              timeFilter={timeFilter}
              onCategoryToggle={toggleCategory}
              onTimeFilterChange={setTimeFilter}
            />
          </div>

          {/* Main calendar */}
          <div className="calendar-area">
            <Calendar
              currentDate={currentDate}
              daysInMonth={daysInMonth}
              tasks={filteredTasks}
              onDayMouseDown={handleDayMouseDown}
              onDayMouseEnter={handleDayMouseEnter}
              onDayMouseUp={handleDayMouseUp}
              onTaskClick={(task) => {
                setEditingTask(task);
                setShowTaskModal(true);
              }}
              onTaskMove={moveTask}
              onTaskResize={resizeTask}
            />
          </div>
        </div>

        {/* <TaskModal
          show={showTaskModal || (isSelecting && selectedDays.length > 0)}
          onHide={() => {
            setShowTaskModal(false);
            setEditingTask(null);
            setSelectedDays([]);
          }}
          task={editingTask || undefined}
          selectedDays={selectedDays}
          onSubmit={handleTaskSubmit}
        /> */}
        <TaskModal
  show={showTaskModal || (isSelecting && selectedDays.length > 0)}
  onHide={() => {
    setShowTaskModal(false);
    setEditingTask(null);
    setSelectedDays([]);
  }}
  task={editingTask || undefined}
  selectedDays={selectedDays} // This should contain all selected days
  onSubmit={handleTaskSubmit}
/>
      </div>
    </DndProvider>
  );
};

export default App;