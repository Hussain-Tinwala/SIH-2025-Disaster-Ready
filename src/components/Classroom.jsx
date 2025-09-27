// import React, { useRef, useEffect } from 'react'
// import { useBox, usePlane } from '@react-three/cannon'
// import * as THREE from 'three'

// // --- Reusable Components for the Scene ---
// function Wall({ position, args }) {
//   const [ref] = useBox(() => ({ type: 'Static', position, args }))
//   return (
//     <mesh ref={ref} receiveShadow>
//       <boxGeometry args={args} />
//       <meshStandardMaterial color="#f0e6d2" />
//     </mesh>
//   )
// }

// function Desk({ position, isSafeZone = false }) {
//   const safeZoneArgs = [1.2, 0.6, 0.8]
//   // The invisible physics trigger for the safe zone
//   const [safeZoneRef] = useBox(() => ({
//     type: 'Static',
//     collisionResponse: false, // makes this a trigger, no physical response
//     position: [position[0], position[1] - 0.3, position[2]],
//     args: safeZoneArgs,
//     userData: { type: 'safe-zone' }
//   }))

//   return (
//     <group position={position}>
//       {/* Desk Top */}
//       <mesh position={[0, 0, 0]} castShadow>
//         <boxGeometry args={[1.2, 0.1, 0.6]} />
//         <meshStandardMaterial color="#8B4513" />
//       </mesh>
//       {/* Legs */}
//       <mesh position={[-0.55, -0.45, 0.25]}>
//         <boxGeometry args={[0.05, 0.9, 0.05]} />
//         <meshStandardMaterial color="#555" />
//       </mesh>
//       <mesh position={[0.55, -0.45, 0.25]}>
//         <boxGeometry args={[0.05, 0.9, 0.05]} />
//         <meshStandardMaterial color="#555" />
//       </mesh>
//       <mesh position={[-0.55, -0.45, -0.25]}>
//         <boxGeometry args={[0.05, 0.9, 0.05]} />
//         <meshStandardMaterial color="#555" />
//       </mesh>
//       <mesh position={[0.55, -0.45, -0.25]}>
//         <boxGeometry args={[0.05, 0.9, 0.05]} />
//         <meshStandardMaterial color="#555" />
//       </mesh>
//     </group>
//   )
// }

// function DynamicBook({ position, rotation, apiRef }) {
//   const [ref, api] = useBox(() => ({ mass: 0.1, position, rotation }))
//   // Pass api back to parent via apiRef to allow impulse application
//   useEffect(() => {
//     if (apiRef) apiRef.current = api
//   }, [api, apiRef])

//   return (
//     <mesh ref={ref} castShadow>
//       <boxGeometry args={[0.2, 0.05, 0.3]} />
//       <meshStandardMaterial color={`hsl(${Math.random() * 360}, 50%, 50%)`} />
//     </mesh>
//   )
// }

// // --- The Main Classroom Component ---
// export function Classroom({ earthquakeStarted }) {
//   const [floorRef] = usePlane(() => ({
//     type: 'Static',
//     rotation: [-Math.PI / 2, 0, 0]
//   }))

//   // Ref to store book physics API for applying impulses
//   const bookApiRef1 = useRef()

//   useEffect(() => {
//     if (earthquakeStarted) {
//       // Apply a random impulse to book1 to simulate shaking
//       bookApiRef1.current?.applyImpulse(
//         [Math.random() - 0.5, 0, Math.random() * -0.5],
//         [0, 0, 0]
//       )
//     }
//   }, [earthquakeStarted])

//   return (
//     <group>
//       {/* Floor */}
//       <mesh ref={floorRef} receiveShadow>
//         <planeGeometry args={[20, 20]} />
//         <meshStandardMaterial color="#777" roughness={0.5} />
//       </mesh>

//       {/* Walls */}
//       <Wall position={[0, 2.5, -10]} args={[20, 5, 0.2]} />
//       <Wall position={[0, 2.5, 10]} args={[20, 5, 0.2]} />
//       <Wall position={[-10, 2.5, 0]} args={[0.2, 5, 20]} />
//       <Wall position={[10, 2.5, 0]} args={[0.2, 5, 20]} />

//       {/* Ceiling */}
//       <mesh position={[0, 5, 0]}>
//         <boxGeometry args={[20, 0.2, 20]} />
//         <meshStandardMaterial color="#ddd" />
//       </mesh>

//       {/* Desks */}
//       <Desk position={[-3, 1, 0]} isSafeZone={true} />
//       <Desk position={[0, 1, 0]} />
//       <Desk position={[3, 1, 0]} />
//       <Desk position={[-3, 1, -3]} />
//       <Desk position={[0, 1, -3]} />
//       <Desk position={[3, 1, -3]} />

//       {/* Props */}
//       <mesh position={[-5, 2.5, -9.8]} castShadow>
//         <boxGeometry args={[4, 2, 0.1]} />
//         <meshStandardMaterial color="white" />
//       </mesh>

//       {/* Books on a shelf that will fall */}
//       <DynamicBook
//         apiRef={bookApiRef1}
//         position={[-9.8, 4, 2]}
//         rotation={[0, 0.2, 0]}
//       />
//       <DynamicBook position={[-9.8, 4.05, 1.7]} rotation={[0, 0.1, 0]} />
//       <DynamicBook position={[-9.8, 4.1, 1.4]} rotation={[0, 0.3, 0]} />
//     </group>
//   )
// }





// /src/components/Classroom.jsx

import React from 'react';
import { usePlane, useBox } from '@react-three/cannon';

// Simple component for a static prop
const Prop = ({ position, args, color }) => (
  <mesh position={position} castShadow>
    <boxGeometry args={args} />
    <meshStandardMaterial color={color} />
  </mesh>
);

// Component for a dynamic prop that can fall
const DynamicProp = ({ position, args, color }) => {
  const [ref] = useBox(() => ({ mass: 1, position, args }));
  return (
    <mesh ref={ref} castShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

// The main environment
export default function Classroom() {
  // Floor
  const [floorRef] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], position: [0, 0, 0] }));

  return (
    <>
      <mesh ref={floorRef} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#808080" />
      </mesh>

      {/* Walls */}
      <Prop position={[-10, 5, 0]} args={[0.2, 10, 20]} color="#d3d3d3" />
      <Prop position={[10, 5, 0]} args={[0.2, 10, 20]} color="#d3d3d3" />
      <Prop position={[0, 5, -10]} args={[20, 10, 0.2]} color="#d3d3d3" />
      
      {/* Teacher's Desk (Safe Zone) */}
      <Prop position={[-8, 0.75, 0]} args={[2.5, 1.5, 1.5]} color="#a0522d" />
      
      {/* Student Desks */}
      {[...Array(3)].map((_, row) =>
        [...Array(2)].map((_, col) => (
          <Prop key={`${row}-${col}`} position={[col * 5 - 2, 0.6, row * 4 - 2]} args={[2, 1.2, 1]} color="#f0e68c" />
        ))
      )}

      {/* Bookshelf */}
      <Prop position={[8, 2, -4]} args={[1, 4, 3]} color="#8b4513" />

      {/* Dynamic Books that will fall */}
      <DynamicProp position={[8, 4.2, -5]} args={[0.5, 0.7, 0.2]} color="red" />
      <DynamicProp position={[8, 4.2, -4.5]} args={[0.5, 0.7, 0.2]} color="blue" />
      <DynamicProp position={[8, 4.2, -4]} args={[0.5, 0.7, 0.2]} color="green" />
    </>
  );
}