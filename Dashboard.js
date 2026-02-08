import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [asteroids, setAsteroids] = useState([]);
  const [watched, setWatched] = useState([]);

  useEffect(() => {
    axios.get('/api/asteroids/feed').then(res => setAsteroids(res.data));
    // Fetch watched asteroids
  }, []);

  const watchAsteroid = (asteroid) => {
    axios.post('/api/asteroids/watch', asteroid, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
  };

  return (
    <div className="dashboard">
      <h1>Cosmic Watch Dashboard</h1>
      <ul>
        {asteroids.map(asteroid => (
          <li key={asteroid.id}>
            {asteroid.name} - Risk: {asteroid.riskScore} 
            <button onClick={() => watchAsteroid(asteroid)}>Watch</button>
            <Link to={`/asteroid/${asteroid.id}`}>Details</Link>
            <Link to={`/3d/${asteroid.id}`}>3D View</Link>
            <Link to={`/chat/${asteroid.id}`}>Chat</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;