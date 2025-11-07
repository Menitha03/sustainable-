import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import UserPage from "./pages/UserPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import "./index.css";

function App() {
  const [activePage, setActivePage] = useState("user");

  return (
    <div className="App">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      {activePage === "user" ? <UserPage /> : <AdminPage />}
    </div>
  );
}

export default App;
