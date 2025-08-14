import React from "react";
import UserCard from "./UserCard";

export default function UserList({ users }) {
  return (
    <div className="user-list">
      {users.map((user) => (
        <UserCard 
          key={user.id} 
          name={user.name} 
          email={user.email}
          avatar={user.avatar}
        />
      ))}
    </div>
  );
}