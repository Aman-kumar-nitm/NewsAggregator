import Header from "./componenets/layout/Header/Header.jsx";
import NewsSlider from "./componenets/Slider/Slider.jsx";
import React from 'react'
import { useState } from "react";
import Timeline from "./componenets/timeline/timeline.jsx";
import Resource from "./componenets/Resources/Resource.jsx";
const App = () => {
  const news = [
  {
    title: "AI Revolution is Changing the Tech Industry",
    description: "Artificial Intelligence is rapidly transforming industries with automation and smarter decision-making.",
    urlToImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    title: "Global Markets See Major Growth in 2026",
    description: "Stock markets worldwide are experiencing a surge driven by tech and renewable energy sectors.",
    urlToImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
  },
  {
    title: "India Launches New Space Mission",
    description: "ISRO successfully launches a next-gen satellite to improve communication and weather forecasting.",
    urlToImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
  {
    title: "AI Revolution is Changing the Tech Industry",
    description: "Artificial Intelligence is rapidly transforming industries with automation and smarter decision-making.",
    urlToImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    title: "Global Markets See Major Growth in 2026",
    description: "Stock markets worldwide are experiencing a surge driven by tech and renewable energy sectors.",
    urlToImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
  },
  {
    title: "India Launches New Space Mission",
    description: "ISRO successfully launches a next-gen satellite to improve communication and weather forecasting.",
    urlToImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
  {
    title: "AI Revolution is Changing the Tech Industry",
    description: "Artificial Intelligence is rapidly transforming industries with automation and smarter decision-making.",
    urlToImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    title: "Global Markets See Major Growth in 2026",
    description: "Stock markets worldwide are experiencing a surge driven by tech and renewable energy sectors.",
    urlToImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
  },
  {
    title: "India Launches New Space Mission",
    description: "ISRO successfully launches a next-gen satellite to improve communication and weather forecasting.",
    urlToImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
  },
  {
    title: "Startups Boom in India’s Tech Ecosystem",
    description: "India continues to emerge as a global hub for innovative startups and unicorns.",
    urlToImage: "https://images.unsplash.com/photo-1551434678-e076c223a692",
  }
];
const timelineData = [
  {
    date: "March 1, 2026",
    title: "Missile strikes begin",
    description: "Iran launches first wave of missiles targeting key areas.",
  },
  {
    date: "March 2, 2026",
    title: "Israel responds",
    description: "Israel conducts counter airstrikes on military bases.",
  },
  {
    date: "March 3, 2026",
    title: "Global reaction",
    description: "UN calls for emergency meeting over escalating tensions.",
  },
];
const newsData = {
  title: "Breaking: Major Tech Breakthrough Announced",
      summary: "Scientists have discovered a revolutionary new technology that could change everything. This breakthrough promises to make renewable energy 10x more efficient and affordable for everyone around the world.",
      images: [
        "https://images.unsplash.com/photo-1677442136019-21780ecad995",
        "https://images.unsplash.com/photo-1677442136019-21780ecad995"
      ],
      originalUrl: "https://example.com/full-long-news-article"
};
  return <>
  <Header/>
  <NewsSlider news={news} />
  <Timeline data={timelineData}/>
  <div>
   <iframe
  width="600"
  height="450"
  style={{ border: 0 }}
  loading="lazy"
  allowFullScreen
  src="https://www.google.com/maps?q=Space+Needle,Seattle+WA&output=embed"
></iframe>
  </div>

<Resource news={newsData}/>
  </>;
};

export default App;
