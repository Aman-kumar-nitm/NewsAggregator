import React from "react";
import "./Header.css";
import { FaSearch } from "react-icons/fa";

const Header = () => {
  const categories = [
    "News",
    "Sports",
    "Play",
    "Money",
    "Weather",
    "Shopping"
  ];

  return (
    <div className="header">
      
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="logo">MyNews</div>

        <div className="search-container">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search news..."
            className="search-input"
          />
        </div>

        <div className="weather">
          🌤️ 28°C
        </div>
      </div>

      {/* NAV BAR */}
      <div className="nav">
        {categories.map((cat, index) => (
          <span key={index} className="nav-item">
            {cat}
          </span>
        ))}
      </div>

    </div>
  );
};

export default Header;