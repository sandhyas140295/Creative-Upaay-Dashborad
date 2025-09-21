import React from 'react';
import TaskCard from './TaskCard';

const Column = ({ title, tasks }) => {
  return (
    <div className="column">
      <div className="column-header">
        <h3>
          {title} <span className="count">{tasks.length}</span>
        </h3>
      </div>
      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="empty-message">No tasks here</div>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
};

export default Column;
