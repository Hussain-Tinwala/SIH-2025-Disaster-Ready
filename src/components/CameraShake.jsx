// /src/components/CameraShake.jsx

import React from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function CameraShake() {
  const { camera } = useThree();
  const shakeFactor = 0.15; // How intense the shake is

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Apply a random, oscillating offset to the camera
    camera.position.x += Math.sin(time * 50) * shakeFactor * 0.2;
    camera.position.y += Math.cos(time * 40) * shakeFactor * 0.2;
    
    // Also apply a slight rotation for more realism
    camera.rotation.z += Math.sin(time * 30) * 0.005;
  });

  return null; // This component doesn't render anything itself
}