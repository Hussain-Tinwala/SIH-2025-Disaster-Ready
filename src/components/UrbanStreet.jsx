// /src/components/UrbanStreet.jsx

import React from 'react';
import { usePlane, useBox } from '@react-three/cannon';

const Prop = ({ position, args, color = '#555' }) => {
  const [ref] = useBox(() => ({ type: 'Static', position, args }));
  return (
    <mesh ref={ref} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

// This is the platform the player must reach
// const SafeZone = ({ position, args }) => {
//   const [ref] = useBox(() => ({ 
//     isTrigger: true, // This makes it a trigger volume
//     position, 
//     args 
//   }));
//   return (
//     <mesh ref={ref}>
//       <boxGeometry args={args} />
//       <meshStandardMaterial wireframe color="green" />
//     </mesh>
//   );
// };

const SafeZone = ({ position, args }) => {
  // THE FIX: Added userData property here
  const [ref] = useBox(() => ({ 
    isTrigger: true,
    position, 
    args,
    userData: { isSafeZone: true } // This identifies the trigger
  }));
  
  return (
    <mesh ref={ref}>
      <boxGeometry args={args} />
      <meshStandardMaterial wireframe color="springgreen" transparent opacity={0.5} />
    </mesh>
  );
};


export default function UrbanStreet() {
  const [floorRef] = usePlane(() => ({ type: 'Static', rotation: [-Math.PI / 2, 0, 0] }));

  return (
    <>
      <mesh ref={floorRef} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#444" />
      </mesh>

      {/* Sidewalks */}
      <Prop position={[-8, 0.1, 0]} args={[4, 0.2, 20]} color="#777" />
      <Prop position={[8, 0.1, 0]} args={[4, 0.2, 20]} color="#777" />

      {/* Building Facades */}
      <Prop position={[-11, 5, 0]} args={[2, 10, 20]} color="#888" />
      <Prop position={[11, 5, 0]} args={[2, 10, 20]} color="#888" />

      {/* The truck to climb on for safety */}
      <Prop position={[0, 0.75, -5]} args={[3, 1.5, 6]} color="#a02d2d" />
      <Prop position={[0, 2, -3.5]} args={[2.5, 1, 3]} color="#701d1d" />
      
      {/* The invisible safe zone on top of the truck */}
      <SafeZone position={[0, 3, -3.5]} args={[3, 1, 4]} />
    </>
  );
}