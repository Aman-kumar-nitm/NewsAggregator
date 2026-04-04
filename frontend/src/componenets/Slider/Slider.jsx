import React, { useEffect, useState } from "react";
import "./Slider.css";

const NewsSlider = ({ news }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === news.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? news.length - 1 : prev - 1
    );
  };

  // Auto slide every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  if (!news || news.length === 0) return null;

  return (
    <div className="slider">
      <button className="left-btn" onClick={prevSlide}>
        ❮
      </button>

      <div className="slide">
        <img
          src={news[currentIndex].urlToImage}
          alt="news"
        />
        <div className="content">
          <h2>{news[currentIndex].title}</h2>
          <p>{news[currentIndex].description}</p>
        </div>
      </div>

      <button className="right-btn" onClick={nextSlide}>
        ❯
      </button>
    </div>
  );
};

export default NewsSlider;