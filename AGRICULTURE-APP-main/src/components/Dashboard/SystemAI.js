import { useEffect, useState } from 'react';
import { dataRef } from '../../firebase';
import { onValue } from 'firebase/database';
import "./styles/SystemAI.css"

const SystemAI = () => {
  const [systemData, setSystemData] = useState(null);

  useEffect(() => {
    const unsubscribe = onValue(dataRef, (snapshot) => {
      const data = snapshot.val();
      setSystemData(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="dashboard-container">
      <h2>AI System Status</h2>
      
      {systemData ? (
        <div className="ai-status">
          {/* Status Card */}
          <div className="status-card">
            <h3>System Status</h3>
            <div className={`status-indicator ${systemData.etat === 0 ? 'good' : 'warning'}`}>
              {systemData.cause}
            </div>
            <p>Current state: {systemData.etat === 0 ? 'Normal' : 'Attention needed'}</p>
          </div>

          {/* Intervention Card */}
          <div className="status-card">
            <h3>Intervention</h3>
            <p>{systemData.intervention}</p>
          </div>

          {/* Indicators Card */}
          <div className="status-card">
            <h3>System Indicators</h3>
            <div className="indicators-grid">
              <div className={`indicator ${systemData.led_verte ? 'on' : 'off'}`}>
                LED Status: {systemData.led_verte ? 'ON' : 'OFF'}
              </div>
              <div className={`indicator ${systemData.relais_general ? 'on' : 'off'}`}>
                Main Relay: {systemData.relais_general ? 'ACTIVE' : 'INACTIVE'}
              </div>
              <div className={`indicator ${systemData.relais_irrig ? 'on' : 'off'}`}>
                Irrigation: {systemData.relais_irrig ? 'ACTIVE' : 'INACTIVE'}
              </div>
              <div className={`indicator ${systemData.relais_npk ? 'on' : 'off'}`}>
                NPK System: {systemData.relais_npk ? 'ACTIVE' : 'INACTIVE'}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p>Loading AI system data...</p>
      )}
    </div>
  );
};

export default SystemAI;