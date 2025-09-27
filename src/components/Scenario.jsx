// import { Canvas } from '@react-three/fiber'
// import { OrbitControls, Html, useGLTF } from '@react-three/drei'

// function Classroom() {
//   const student = useGLTF('/models/student.glb')
//   const fire = useGLTF('/models/fire.glb')
  
//   return (
//     <>
//       <primitive object={student.scene} position={[0,0,0]} />
//       <primitive object={fire.scene} position={[2,0,1]} />
//     </>
//   )
// }

// export default function Scenario3D() {
//   return (
//     <Canvas camera={{ position: [0,2,5], fov:50 }}>
//       <ambientLight intensity={0.5}/>
//       <directionalLight position={[5,10,5]} intensity={1}/>
//       <Classroom/>
//       <OrbitControls enableZoom={false}/>
//     </Canvas>
//   )
// }





// // /src/components/Scenario.jsx

// import React, { useState, useEffect, Suspense } from 'react';
// import { Canvas } from '@react-three/fiber';
// import { Physics } from '@react-three/cannon';
// import { PointerLockControls } from '@react-three/drei';
// import { EffectComposer, Vignette, Bloom } from '@react-three/postprocessing';

// // import Classroom from './Classroom';
// // import Player from './Player';
// // import HUD from './HUD';

// import Classroom from './Classroom';
// import Office from './Office'; // New
// import Player from './Player';
// import HUD from './HUD';

// // This component will now manage which world to load
// const World = ({ drill }) => {
//   switch (drill.id) {
//     case 'fire':
//       return <Office />;
//     case 'earthquake':
//       return <Classroom />;
//     // Add cases for 'flood', etc. later
//     default:
//       return <Classroom />;
//   }
// };

// export default function Scenario({ drill, onExit }) {
//   const [gameState, setGameState] = useState('intro'); // intro | playing | success | fail
//   // const [timer, setTimer] = useState(15);
//   const [timer, setTimer] = useState(30); // More time for this scenario
//   const [inventory, setInventory] = useState({ hasExtinguisher: false }); // New state for inventory
//   const [objective, setObjective] = useState("Find the fire extinguisher"); // New state for objectives


//   // Main Game Loop Logic
//   useEffect(() => {
//     if (gameState === 'intro') {
//       const introTimer = setTimeout(() => setGameState('playing'), 4000);
//       return () => clearTimeout(introTimer);
//     }

//     if (gameState === 'playing') {
//       if (timer > 0) {
//         const gameTimer = setInterval(() => setTimer((t) => t - 1), 1000);
//         return () => clearInterval(gameTimer);
//       } else {
//         setGameState('fail');
//       }
//     }
//   }, [gameState, timer]);

//   // Update objective when inventory changes
//   useEffect(() => {
//     if (inventory.hasExtinguisher) {
//       setObjective("Extinguish the fire to clear the exit!");
//     }
//   }, [inventory]);

//   return (
//     <div className="w-full h-screen relative bg-black">
//       <Canvas shadows camera={{ fov: 75 }}>
//         <Suspense fallback={null}>
//           {/* Lighting */}
//           <ambientLight intensity={0.2} />
//           <directionalLight
//             position={[10, 15, 5]}
//             intensity={1.5}
//             castShadow
//             shadow-mapSize-width={2048}
//             shadow-mapSize-height={2048}
//           />
          
//           <Physics gravity={[0, -30, 0]}>
//             <Classroom />
//             {gameState === 'playing' && <Player onReachSafeZone={() => setGameState('success')} />}
//           </Physics>

//           {/* Controls are only active during gameplay */}
//           {gameState === 'playing' && <PointerLockControls />}

//           {/* Post-processing effects for cinematic feel */}
//           <EffectComposer>
//             <Bloom intensity={0.5} luminanceThreshold={0.8} />
//             <Vignette eskil={false} offset={0.1} darkness={1.1} />
//           </EffectComposer>
//         </Suspense>
//       </Canvas>

//       <HUD gameState={gameState} timer={timer} onExit={onExit} />
//     </div>
//   );
// }







// /src/components/Scenario.jsx

import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { PointerLockControls } from '@react-three/drei';
import { EffectComposer, Vignette, Bloom } from '@react-three/postprocessing';

import Classroom from './Classroom';
import Office from './Office';
import Player from './Player';
import HUD from './HUD';
import CameraShake from './CameraShake'; // 1. Import CameraShake
import { RisingWater, Rain } from './Effects'; // New
import UrbanStreet from './UrbanStreet'; // New

// This component correctly manages which world to load
// const World = ({ drill }) => {
//   switch (drill.id) {
//     case 'fire':
//       return <Office />;
//     case 'earthquake':
//       return <Classroom />;
//     default:
//       return <Classroom />;
//   }
// };
const World = ({ drill }) => {
  switch (drill.id) {
    case 'fire': return <Office />;
    case 'earthquake': return <Classroom />;
    case 'flood': return <UrbanStreet />; // Add flood case
    default: return <Classroom />;
  }
};

export default function Scenario({ drill, onExit }) {
  const [gameState, setGameState] = useState('intro');
  const [isPaused, setIsPaused] = useState(true);
  const [timer, setTimer] = useState(drill.id === 'fire' ? 30 : 15); // Dynamic timer
  const [inventory, setInventory] = useState({ hasExtinguisher: false });
  // const [objective, setObjective] = useState(
  //   drill.id === 'fire' ? "Find the fire extinguisher" : "GET UNDER THE TEACHER'S DESK!"
  // );
  // AFTER (Correct)
const [objective, setObjective] = useState(
  drill.id === 'fire' 
    ? "Find the fire extinguisher" 
    : drill.id === 'flood'
      ? "Reach the high ground!"
      : "GET UNDER THE TEACHER'S DESK!"
);
  const [waterLevel, setWaterLevel] = useState(null); // New state for water

  // Main Game Loop Logic
  useEffect(() => {
    if (gameState === 'intro') {
      const introTimer = setTimeout(() => setGameState('playing'), 4000);
      return () => clearTimeout(introTimer);
    }

    if (gameState === 'playing' && timer > 0) {
      const gameTimer = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(gameTimer);
    } else if (gameState === 'playing' && timer <= 0) {
      setGameState('fail');
    }
  }, [gameState, timer]);

  // Update objective when inventory changes
  useEffect(() => {
    if (inventory.hasExtinguisher) {
      setObjective("Extinguish the fire to clear the exit!");
    }
  }, [inventory]);

  return (
    <div className="w-full h-screen relative bg-black">
      <Canvas shadows camera={{ fov: 75 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <directionalLight
            position={[10, 15, 5]}
            intensity={1.5}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          {/* NEW: Use isPaused to conditionally render controls */}
          {gameState === 'playing' && !isPaused && <PointerLockControls />}
          
          {/* --- CORRECTED SECTION --- */}
          <Physics gravity={[0, -30, 0]}>
            {/* 1. Now correctly uses the dynamic World component */}
            <World drill={drill} /> 

            {/* 2. Now correctly renders the Player with all the new props */}
            {gameState === 'playing' && (
              <Player
                // onReachSafeZone={() => drill.id === 'earthquake' && setGameState('success')}
                onReachSafeZone={() => (drill.id === 'earthquake' || drill.id === 'flood') && setGameState('success')}
                onFail={() => setGameState('fail')}
                waterLevel={waterLevel}
                setInventory={setInventory}
                inventory={inventory}
                onExtinguishFire={() => drill.id === 'fire' && setGameState('success')}
              />
            )}
          </Physics>
          
          {/* 2. Conditionally render the shake effect */}
          {gameState === 'playing' && drill.id === 'earthquake' && <CameraShake />}
          {drill.id === 'flood' && <Rain />}
          {drill.id === 'flood' && <RisingWater gameState={gameState} onWaterLevelChange={setWaterLevel} />}

          {gameState === 'playing' && <PointerLockControls />}
          <EffectComposer>
            <Bloom intensity={0.5} luminanceThreshold={0.8} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>

          {/* --- END CORRECTED SECTION --- */}

          {gameState === 'playing' && <PointerLockControls />}

          <EffectComposer>
            <Bloom intensity={0.5} luminanceThreshold={0.8} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      <HUD
        gameState={gameState}
        isPaused={isPaused} // NEW: Pass state to HUD
        timer={timer}
        onExit={onExit}
        inventory={inventory}
        objective={objective}
        // highlighted prop would be passed from Player if we lift that state up
      />
    </div>
  );
}