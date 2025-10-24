import React from 'react';
import SearchBar from '../components/SearchBar';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <h1>Welcome to ExploreSphere</h1>
      <p>Your futuristic travel booking partner.</p>
      <SearchBar />
    </div>
  );
};

export default HomePage;