import React, { useState, useEffect } from 'react';

const FilterBar = ({ onFilterChange }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priority, setPriority] = useState('All');
  const [due, setDue] = useState('All'); // new filter

  useEffect(() => {
    const handler = setTimeout(() => {
      onFilterChange({ search, category, priority, due });
    }, 120);

    return () => clearTimeout(handler);
  }, [search, category, priority, due, onFilterChange]);

  return (
    <div className="filter-bar">
      <input
        aria-label="search"
        type="text"
        placeholder="Search title or description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>All</option>
        <option>Work</option>
        <option>Personal</option>
        <option>Ops</option>
        <option>General</option>
      </select>

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>All</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select value={due} onChange={(e) => setDue(e.target.value)}>
        <option>All</option>
        <option>Upcoming</option>
        <option>Overdue</option>
      </select>
    </div>
  );
};

export default FilterBar;
