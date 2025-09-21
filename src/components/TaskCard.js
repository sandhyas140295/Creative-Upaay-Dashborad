import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, updateTask } from '../redux/actions/taskActions';

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();

  const onDelete = () => {
    if (window.confirm('Delete this task?')) dispatch(deleteTask(task.id));
  };

  const changeStatus = (e) => {
    dispatch(updateTask({ ...task, status: e.target.value }));
  };

  let dueStatus = '';
  if (task.dueDate) {
    const today = new Date();
    const due = new Date(task.dueDate);
    dueStatus = due < today ? 'Overdue' : 'Upcoming';
  }

  return (
    <div className="task-card">
      <div className="task-top">
        <h4>{task.title}</h4>
        <div className="task-controls">
          <select value={task.status} onChange={changeStatus}>
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <button className="icon-btn" onClick={onDelete}>✕</button>
        </div>
      </div>

      <p className="task-desc">{task.description}</p>

      <div className="task-meta">
        <span className="meta">{task.category}</span>
        <span className="meta">{task.priority}</span>
        {task.dueDate && (
          <span className={`meta ${dueStatus === 'Overdue' ? 'due-overdue' : 'due-upcoming'}`}>
            {task.dueDate} ({dueStatus})
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
