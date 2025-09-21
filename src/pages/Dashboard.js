import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import Column from '../components/Column';
import FilterBar from '../components/FilterBar';
import AddTaskModal from '../components/AddTaskModal';

const Dashboard = () => {
  const tasks = useSelector((state) => state.tasksState.tasks);
  const [filters, setFilters] = useState({ search: '', category: 'All', priority: 'All', due: 'All' });

  const filtered = useMemo(() => {
    const today = new Date();

    return tasks.filter((t) => {
      if (filters.category !== 'All' && t.category !== filters.category) return false;
      if (filters.priority !== 'All' && t.priority !== filters.priority) return false;
      if (filters.search && !(`${t.title} ${t.description}`.toLowerCase().includes(filters.search.toLowerCase()))) return false;

      // Due date filter
      if (filters.due !== 'All' && t.dueDate) {
        const due = new Date(t.dueDate);
        if (filters.due === 'Upcoming' && due < today) return false;
        if (filters.due === 'Overdue' && due >= today) return false;
      }

      if (filters.due === 'Upcoming' && !t.dueDate) return false;
      if (filters.due === 'Overdue' && !t.dueDate) return false;

      return true;
    });
  }, [tasks, filters]);

  const byStatus = useMemo(() => ({
    todo: filtered.filter((t) => t.status === 'todo'),
    inprogress: filtered.filter((t) => t.status === 'inprogress'),
    done: filtered.filter((t) => t.status === 'done'),
  }), [filtered]);

  return (
    <div className="dashboard container">
      <div className="dashboard-top">
        <FilterBar onFilterChange={(f) => setFilters(f)} />
        <AddTaskModal />
      </div>

      <div className="board">
        <Column title="To Do" tasks={byStatus.todo} />
        <Column title="In Progress" tasks={byStatus.inprogress} />
        <Column title="Done" tasks={byStatus.done} />
      </div>
    </div>
  );
};

export default Dashboard;
