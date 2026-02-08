import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';

function ThreeDView({ match }) {
  // Simplified: Render Earth and asteroid orbit
  return (
    <Canvas>
      <OrbitControls />
      <Sphere args={[1, 32, 32]} position={[0, 0, 0]} /> {/* Earth */}
      <Sphere args={[0.1, 16, 16]} position={[2, 0, 0]} /> {/* Asteroid */}
    </Canvas>
  );
}

export default ThreeDView;