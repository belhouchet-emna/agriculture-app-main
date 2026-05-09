import React, { useEffect, useState } from 'react';
import { getDatabase, ref, onValue } from 'firebase/database';
import './styles/Home.css'; // custom CSS

const Home = () => {
  const [lightLevel, setLightLevel] = useState(null);
  const [mode, setMode] = useState('Loading...');

  useEffect(() => {
    const db = getDatabase();
    const lightRef = ref(db, 'capteurs/lumiere');

    const unsubscribe = onValue(lightRef, (snapshot) => {
      const value = snapshot.val();
      setLightLevel(value);
      setMode(value > 100 ? 'Jour' : 'Nuit');
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className={`home-container ${mode.toLowerCase()}`}>
      <div className="home-content glass-card">
        <h2>Dashboard Home</h2>
        <p>Bienvenue sur votre tableau de bord</p>
        <p className="mode-label">Mode actuel : <strong>{mode}</strong></p>
        <p className="light-level">Niveau de lumière : {lightLevel}</p>
      </div>
    </div>
  );
};

export default Home;
