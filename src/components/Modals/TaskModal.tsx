// import React from 'react';
// import { Modal, Button, Form } from 'react-bootstrap';
// import { Task, TaskCategory } from '../../types';
// import { format } from 'date-fns';

// interface TaskModalProps {
//   show: boolean;
//   onHide: () => void;
//   task?: Task;
//   selectedDays?: Date[];
//   onSubmit: (name: string, category: TaskCategory) => void;
// }

// const TaskModal: React.FC<TaskModalProps> = ({
//   show,
//   onHide,
//   task,
//   selectedDays,
//   onSubmit
// }) => {
//   const [name, setName] = React.useState(task?.name || '');
//   const [category, setCategory] = React.useState<TaskCategory>(task?.category || 'To Do');

//   React.useEffect(() => {
//     if (task) {
//       setName(task.name);
//       setCategory(task.category);
//     } else {
//       setName('');
//       setCategory('To Do');
//     }
//   }, [task]);

//   const handleSubmit = () => {
//     onSubmit(name, category);
//     onHide();
//   };

//   return (
//     <Modal show={show} onHide={onHide}>
//       <Modal.Header closeButton>
//         <Modal.Title>{task ? 'Edit Task' : 'Create Task'}</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         <Form>
//           <Form.Group className="mb-3">
//             <Form.Label>Task Name</Form.Label>
//             <Form.Control
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter task name"
//             />
//           </Form.Group>
//           <Form.Group className="mb-3">
//             <Form.Label>Category</Form.Label>
//             <Form.Select
//               value={category}
//               onChange={(e) => setCategory(e.target.value as TaskCategory)}
//             >
//               <option value="To Do">To Do</option>
//               <option value="In Progress">In Progress</option>
//               <option value="Review">Review</option>
//               <option value="Completed">Completed</option>
//             </Form.Select>
//           </Form.Group>
//           {selectedDays && selectedDays.length > 0 && !task && (
//             <Form.Group className="mb-3">
//               <Form.Label>Duration</Form.Label>
//               <Form.Control
//                 type="text"
//                 value={`${format(selectedDays[0], 'MMM d')} - ${format(selectedDays[selectedDays.length - 1], 'MMM d')} (${selectedDays.length} days)`}
//                 readOnly
//               />
//             </Form.Group>
//           )}
//         </Form>
//       </Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={onHide}>
//           Cancel
//         </Button>
//         <Button variant="primary" onClick={handleSubmit} disabled={!name.trim()}>
//           {task ? 'Update' : 'Create'}
//         </Button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// export default TaskModal;
import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { format } from 'date-fns';
import { Task, TaskCategory } from '../../types';

interface TaskModalProps {
  show: boolean;
  onHide: () => void;
  task?: Task;
  selectedDays?: Date[];
  onSubmit: (name: string, category: TaskCategory) => void;
}

const TaskModal: React.FC<TaskModalProps> = ({
  show,
  onHide,
  task,
  selectedDays = [],
  onSubmit
}) => {
  const [name, setName] = React.useState(task?.name || '');
  const [category, setCategory] = React.useState<TaskCategory>(task?.category || 'To Do');

  React.useEffect(() => {
    if (task) {
      setName(task.name);
      setCategory(task.category);
    } else {
      setName('');
      setCategory('To Do');
    }
  }, [task]);

  const handleSubmit = () => {
    onSubmit(name, category);
    onHide();
  };

  // Calculate duration for new tasks
//   const duration = selectedDays.length > 1 
//     ? `${selectedDays.length} days (${format(selectedDays[0], 'MMM d')} - ${format(selectedDays[selectedDays.length - 1], 'MMM d')})`
//     : '1 day';
// In TaskModal.tsx
const durationDays = selectedDays.length;
const sortedDays = [...selectedDays].sort((a, b) => a.getTime() - b.getTime());
const startDate = sortedDays[0];
const endDate = sortedDays[sortedDays.length - 1];

const duration = durationDays > 1 
  ? `${durationDays} days (${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d')})`
  : '1 day';

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>{task ? 'Edit Task' : 'Create Task'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Task Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter task name"
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Select
              value={category}
              onChange={(e) => setCategory(e.target.value as TaskCategory)}
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">Review</option>
              <option value="Completed">Completed</option>
            </Form.Select>
          </Form.Group>
          {!task && selectedDays.length > 0 && (
            <Form.Group className="mb-3">
              <Form.Label>Duration</Form.Label>
              <Form.Control
                type="text"
                value={duration}
                readOnly
              />
            </Form.Group>
          )}
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit} disabled={!name.trim()}>
          {task ? 'Update' : 'Create'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default TaskModal;