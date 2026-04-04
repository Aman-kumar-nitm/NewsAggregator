// Resource.jsx
import React from "react";
import "./Resource.css";

const Resource = ({ news }) => {
  // If no news data is passed
  if (!news) {
    return (
      <div className="resource-container">
        <p className="no-news">No news selected. Please go back and select a news article.</p>
      </div>
    );
  }

  return (
    <div className="resource-container">
      {/* Heading */}
      <h1 className="news-heading">{news.title}</h1>

      {/* Summarized News */}
      <div className="summary-box">
        <p className="summary-text">{news.summary}</p>
      </div>

      {/* Images (if available) */}
      {news.images && news.images.length > 0 && (
        <div className="images-section">
          {news.images.map((img, index) => (
            <img 
              key={index} 
              src={img} 
              alt={`News image ${index + 1}`}
              className="news-image"
            />
          ))}
        </div>
      )}

      {/* Links Section - like Google/GitHub auth buttons */}
      <div className="links-section">
        <h3 className="links-title">Read Full Article:</h3>
        <div className="links-buttons">
          <a 
            href={news.originalUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="link-btn google-btn"
          >
            📰 Read on Google News
          </a>
          <a 
            href={news.originalUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="link-btn github-btn"
          >
            📖 Read on GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resource;