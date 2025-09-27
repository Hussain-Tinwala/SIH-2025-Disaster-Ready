// /src/components/Interactables.jsx

import React, { useRef } from 'react';
import { useBox, useCylinder } from '@react-three/cannon';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// The Fire Extinguisher the player can pick up
export function FireExtinguisher({ position }) {
  const [ref] = useBox(() => ({
    mass: 1,
    position,
    args: [0.2, 0.5, 0.2],
    // Add userData to make it identifiable by the raycaster
    userData: { type: 'extinguisher' }
  }));

  return (
    <mesh ref={ref} castShadow>
      <cylinderGeometry args={[0.1, 0.1, 0.5, 16]} />
      <meshStandardMaterial color="red" />
    </mesh>
  );
}

// The Fire the player must put out
export function FireObstacle({ position }) {
  const fireRef = useRef();
  const [ref] = useCylinder(() => ({
    isTrigger: true, // It's a trigger volume, not a solid object
    position,
    args: [0.5, 0.5, 3], // radiusTop, radiusBottom, height
    userData: { type: 'fire' }
  }));

  useFrame((state) => {
    if (fireRef.current) {
      fireRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 5) * 0.3;
      fireRef.current.scale.x = 1 + Math.cos(state.clock.elapsedTime * 4) * 0.2;
    }
  });

  return (
    <mesh ref={fireRef} position={position} scale={[1, 1, 1]}>
      <coneGeometry args={[0.5, 3, 16]} />
      <meshStandardMaterial color="#FF6347" emissive="#FF4500" transparent opacity={0.8} />
    </mesh>
  );
}