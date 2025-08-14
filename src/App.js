// App.js
import React, { useState } from "react";
import UserList from "./UserList";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Karim", email: "karim@example.com", avatar: "👨‍💼" },
    { id: 2, name: "Sara", email: "sara@example.com", avatar: "👩‍💼" },
    { id: 3, name: "Ahmed", email: "ahmed@example.com", avatar: "👨‍💻" },
    { id: 4, name: "Fatima", email: "fatima@example.com", avatar: "👩‍💻" }
  ]);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">👥 User Directory</h1>
        <p className="app-subtitle">Beautiful and Simple User Management</p>
      </header>
      
      <main className="app-main">
        <UserList users={users} />
      </main>
      
      <footer className="app-footer">
        <p>© 2024 - Simple & Beautiful Design</p>
      </footer>
    </div>
  );
}
