// import React from "react";

const Header = () => {
  return (
    <div className="header">
      <input placeholder="Search titles..." />
      <div className="icons">
        <span>🔔</span>
        <span>⚙️</span>
        <span className="avatar">👤</span>
      </div>
    </div>
  );
};

export default Header;