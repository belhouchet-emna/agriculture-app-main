import { useEffect, useState } from 'react';
import { dataRef } from '../../firebase';
import { onValue } from 'firebase/database';
import GaugeChart from 'react-gauge-chart';
import "./styles/System.css";

const System = () => {
  const [sensorData, setSensorData] = useState(null);

  useEffect(() => {
    const unsubscribe = onValue(dataRef, (snapshot) => {
      const data = snapshot.val();
      setSensorData(data.capteurs);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="system-dashboard">
      <h2>Sensor Monitoring</h2>

      {sensorData ? (
        <div className="sensor-grid">
          {/* Temperature Gauge */}
          <div className="sensor-card">
            <h3>Temperature</h3>
            <GaugeChart
              id="temp-gauge"
              percent={(sensorData.temperature - 10) / 30}
              arcPadding={0.02}
              arcWidth={0.3}
              colors={['#5BE12C', '#EA4228']}
              textColor="#000"
              needleColor="#345243"
              needleBaseColor="#000"
              formatTextValue={value => `${Math.round(value * 30 + 10)}°C`}
            />
            <p>Current: {sensorData.temperature}°C</p>
          </div>

          {/* Humidity Gauge */}
          <div className="sensor-card">
            <h3>Humidity</h3>
            <GaugeChart
              id="humidity-gauge"
              percent={sensorData.humidite / 100}
              arcPadding={0.02}
              arcWidth={0.3}
              colors={['#00A8FF', '#005BFF']}
              textColor="#000"
              formatTextValue={value => `${Math.round(value * 100)}%`}
            />
            <p>Current: {sensorData.humidite}%</p>
          </div>

          {/* Air Quality */}
          <div className="sensor-card">
            <h3>Air Quality (AQI)</h3>
            <div className={`aqi-indicator ${sensorData.AQI <= 50 ? 'good' : 
                            sensorData.AQI <= 100 ? 'moderate' : 'poor'}`}>
              {sensorData.AQI}
            </div>
            <p>
              {sensorData.AQI <= 50 ? 'Good' :
               sensorData.AQI <= 100 ? 'Moderate' : 'Poor'} air quality
            </p>
            <p>CO₂: {sensorData.CO2} ppm</p>
            <p>O₂: {sensorData.O2}%</p>
          </div>

          {/* Soil and Gas */}
          <div className="sensor-card">
            <h3>Soil & Gas</h3>
            <div className="sensor-row">
              <span>Soil Moisture:</span>
              <span>{sensorData.sol.toFixed(2)}%</span>
            </div>
            <div className="sensor-row">
              <span>Light Level:</span>
              <span>{sensorData.lumiere ? 'Detected' : 'Dark'}</span>
            </div>
            <div className="sensor-row">
              <span>Gas Detection:</span>
              <span className={sensorData.gaz ? 'warning' : 'safe'}>
                {sensorData.gaz ? 'Detected' : 'Normal'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="loading">Loading sensor data...</div>
      )}
    </div>
  );
};

export default System;
