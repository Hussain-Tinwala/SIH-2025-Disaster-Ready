// /src/components/Effects.jsx

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function RisingWater({ gameState, onWaterLevelChange }) {
  const waterRef = useRef();
  const waterRiseSpeed = 0.1; // meters per second

  useFrame((state, delta) => {
    if (gameState === 'playing' && waterRef.current) {
      waterRef.current.position.y += waterRiseSpeed * delta;
      onWaterLevelChange(waterRef.current.position.y);
    }
  });

  return (
    <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial 
        color="#006994" 
        transparent 
        opacity={0.8} 
        metalness={0.2} 
        roughness={0.3}
      />
    </mesh>
  );
}

export function Rain() {
  const count = 2000;
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;     // x
      positions[i * 3 + 1] = Math.random() * 20;        // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40; // z
    }
    return positions;
  }, [count]);

  const particlesRef = useRef();

  useFrame((state, delta) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] -= 15 * delta; // Move down
        if (positions[i * 3 + 1] < 0) {
          positions[i * 3 + 1] = 20; // Reset to top
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={particles} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#aaa" transparent opacity={0.7} />
    </points>
  );
}