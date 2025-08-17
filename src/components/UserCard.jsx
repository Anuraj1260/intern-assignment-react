// src/components/UserCard.jsx

import React from 'react';
import './UserCard.css';

// Using props destructuring { name, email }
function UserCard({ name, email }) {
  return (
    <div className="user-card">
      <div className="user-card-content">
        <h3>{name}</h3>
        <p>{email}</p>
      </div>
    </div>
  );
}

export default UserCard;