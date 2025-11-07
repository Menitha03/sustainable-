import React from "react";

const Navbar = ({ activePage, setActivePage }) => {
  return (
    <div className="navbar">
      <h2>🌿 Sustainable Living Education</h2>
      <div>
        <button
          className={activePage === "user" ? "active" : ""}
          onClick={() => setActivePage("user")}
        >
          User
        </button>
        <button
          className={activePage === "admin" ? "active" : ""}
          onClick={() => setActivePage("admin")}
        >
          Admin
        </button>
      </div>
    </div>
  );
};

export default Navbar;
