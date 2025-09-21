import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { updateTask } from '../redux/actions/taskActions';

const EditTaskModal = ({ task, onClose }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [category, setCategory] = useState(task.category);
  const [priority, setPriority] = useState(task.priority);
  const [dueDate, setDueDate] = useState(task.dueDate || '');

  const dispatch = useDispatch();
  const titleRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) titleRef.current.focus();
  }, []);

  const saveTask = () => {
    if (!title.trim()) {
      alert('Title is required');
      if (titleRef.current) titleRef.current.focus();
      return;
    }

    dispatch(updateTask({
      ...task,
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
    }));

    onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Edit Task</h3>

        <input
          ref={titleRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          aria-label="Task title"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          aria-label="Task description"
        />

        <div className="modal-row">
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
            <option>General</option>
            <option>Work</option>
            <option>Personal</option>
            <option>Ops</option>
          </select>

          <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Priority">
            <option>Medium</option>
            <option>High</option>
            <option>Low</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Due date"
          />
        </div>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={saveTask}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default EditTaskModal;
