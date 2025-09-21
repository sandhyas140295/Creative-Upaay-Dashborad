import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/actions/taskActions';

const AddTaskModal = ({ defaultStatus = 'todo' }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  const dispatch = useDispatch();
  const titleRef = useRef(null);

  useEffect(() => {
    if (open && titleRef.current) titleRef.current.focus();
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const reset = () => {
    setTitle('');
    setDescription('');
    setCategory('General');
    setPriority('Medium');
    setDueDate('');
  };

  const createTask = () => {
    if (!title.trim()) {
      alert('Please enter title');
      if (titleRef.current) titleRef.current.focus();
      return;
    }

    const task = {
      id: `t_${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      status: defaultStatus,
      category,
      priority,
      dueDate: dueDate || null,
    };

    dispatch(addTask(task));
    reset();
    setOpen(false);
  };

  return (
    <div className="add-task-modal">
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        + Add Task
      </button>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Create Task</h3>

            <input
              ref={titleRef}
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="modal-row">
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>General</option>
                <option>Work</option>
                <option>Personal</option>
                <option>Ops</option>
              </select>

              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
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
              <button className="btn" onClick={() => { reset(); setOpen(false); }}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={createTask}>
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddTaskModal;
