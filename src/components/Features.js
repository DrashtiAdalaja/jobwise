// src/components/Features.js
import React from 'react';
import './Features.css';

const features = [
  {
    title: "AI-Powered Resume Builder",
    description: "Generate professional resumes instantly using AI.",
    image: "/images/resume-icon.png.jpg",
  },
  {
    title: "Job Matching Algorithm",
    description: "Get job recommendations based on your skills and experience.",
    image: "/images/job-search.png.jpg",
  },
  {
    title: "Real-Time Application Tracking",
    description: "Track your job applications in one place.",
    image: "/images/progress-icon.png.jpg",
  },
];

const Features = () => {
  return (
    <section className="features-section">
      <h2 className="features-title">App Features</h2>
      <div className="features-container">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <img src={feature.image} alt={feature.title} className="feature-icon" />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;