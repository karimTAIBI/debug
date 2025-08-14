import React from "react";

export default function UserCard({ name, email, avatar }) {
  return (
    <div className="user-card">
      <div className="user-avatar">{avatar}</div>
      <div className="user-info">
        <h3 className="user-name">{name}</h3>
        <p className="user-email">{email}</p>
      </div>
    </div>
  );
}