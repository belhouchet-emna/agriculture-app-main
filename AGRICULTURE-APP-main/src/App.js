import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthContext from './context/AuthContext';
import Login from './components/Auth/Login';
import Home from './components/Dashboard/Home';
import System from './components/Dashboard/System';
import SystemAI from './components/Dashboard/SystemAI';
import About from './components/Dashboard/About';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';


function App() {
  const { user, loading, logout } = useContext(AuthContext);

  if (loading) {
    return <div>Loading...</div>; // Display loading message while checking the user status
  }

  return (
    <Router>
      {user && <Navbar logout={logout} />} {/* Pass logout function to Navbar */}
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/system" element={user ? <System /> : <Navigate to="/login" />} />
        <Route path="/system-ai" element={user ? <SystemAI /> : <Navigate to="/login" />} />
        <Route path="/about" element={user ? <About /> : <Navigate to="/login" />} />
      </Routes>
      {user && <Footer />}
    </Router>
  );
}

export default App;
