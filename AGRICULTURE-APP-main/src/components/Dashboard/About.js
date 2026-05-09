import React from 'react';
import './styles/About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-card">
        <h2>About This Dashboard</h2>
        <p>
          This smart agriculture dashboard monitors environmental conditions like temperature, humidity, air quality,
          light, soil moisture, and gas presence in real-time.
        </p>
        <p>
          It also integrates an AI-based system that detects anomalies and manages interventions using smart relays for
          irrigation, fertilization, and alerts.
        </p>
        <p>
          Built using <strong>React</strong> and <strong>Firebase</strong>, this project provides a modern and responsive
          interface for efficient smart farming management.
        </p>
      </div>
    </div>
  );
};

export default About;
