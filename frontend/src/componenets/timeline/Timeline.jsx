// Timeline.jsx
import React from "react";
import "./Timeline.css";

const Timeline = ({ data, title = "Timeline" }) => {
  if (!data || data.length === 0) {
    return (
      <div className="timeline-container">
        <h2 className="timeline-title">{title}</h2>
        <p style={{ textAlign: "center", color: "#666" }}>No timeline data available</p>
      </div>
    );
  }

  return (
    <div className="timeline-container">
      <h2 className="timeline-title">{title}</h2>

      <div className="timeline">
        {data.map((item, index) => (
          <div
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            key={index}
          >
            <div className="timeline-content">
              <span className="date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <div className="circle"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;