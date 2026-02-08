import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AsteroidDetails from './components/AsteroidDetails';
import ThreeDView from './components/ThreeDView';
import Chat from './components/Chat';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/asteroid/:id" element={<AsteroidDetails />} />
          <Route path="/3d/:id" element={<ThreeDView />} />
          <Route path="/chat/:id" element={<Chat />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;