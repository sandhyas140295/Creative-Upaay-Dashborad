import React from 'react';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container">
        <h1 className="brand">Creative Upaay Dashboard</h1>
        <div className="nav-actions">
          <span className="small-muted">Redux • LocalStorage</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
