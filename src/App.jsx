// src/App.jsx

import React from 'react';

// 1. Import the new CSS file
import './App.css'; 

import Navbar from './components/Navbar';
import SignUp from './components/SignUp';
import UserCard from './components/UserCard';

function App() {
  return (
    // 2. Use the 'app-container' class on the main div
    <div className="app-container">
      <Navbar />
      
      {/* 3. Wrap the main content in a new div */}
      <div className="content-wrapper">
        <SignUp />
        
        {/* 4. Use the 'user-cards-section' class for the cards */}
        <div className="user-cards-section">
          <h2>Example User Cards</h2>
          <UserCard name="Ada Lovelace" email="ada@example.com" />
          <UserCard name="Grace Hopper" email="grace@example.com" />
          <UserCard name="Alan Turing" email="alan@example.com" />
        </div>
      </div>
    </div>
  );
}

export default App;