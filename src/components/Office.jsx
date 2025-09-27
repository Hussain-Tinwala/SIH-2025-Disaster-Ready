// /src/components/Office.jsx

import React from 'react';
import { usePlane, useBox } from '@react-three/cannon';
import { FireExtinguisher, FireObstacle } from './Interactables';

const Prop = ({ position, args, color }) => (
  <mesh position={position} castShadow>
    <boxGeometry args={args} />
    <meshStandardMaterial color={color} />
  </mesh>
);

export default function Office() {
  const [floorRef] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0] }));

  return (
    <>
      <mesh ref={floorRef} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#555" />
      </mesh>

      {/* Office Walls & Cubicles */}
      <Prop position={[0, 2.5, -10]} args={[20, 5, 0.2]} color="#ccc" />
      <Prop position={[0, 2.5, 10]} args={[20, 5, 0.2]} color="#ccc" />
      <Prop position={[-10, 2.5, 0]} args={[0.2, 5, 20]} color="#ccc" />
      {/* Wall with exit */}
      <Prop position={[10, 2.5, 5]} args={[0.2, 5, 10]} color="#ccc" />
      <Prop position={[10, 2.5, -7.5]} args={[0.2, 5, 5]} color="#ccc" />


      {/* Cubicle Walls */}
      <Prop position={[-5, 1.5, 0]} args={[0.1, 3, 10]} color="#a0a0a0" />
      <Prop position={[0, 1.5, 0]} args={[0.1, 3, 10]} color="#a0a0a0" />
      <Prop position={[5, 1.5, 0]} args={[0.1, 3, 10]} color="#a0a0a0" />

      {/* Interactable Objects */}
      <FireExtinguisher position={[-9, 0.5, 8]} />
      <FireObstacle position={[10, 1.5, -2.5]} />
    </>
  );
}