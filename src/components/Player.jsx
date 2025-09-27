// function Player({ onScore }) {
//   const [ref, api] = useBox(() => ({
//     mass: 1,
//     position: [0, 1, 5],
//     args: [0.5, 1, 0.5],
//   }));

//   const keys = useRef({});
//   const speed = 5;

//   useEffect(() => {
//     const handleKeyDown = (e) => { keys.current[e.key.toLowerCase()] = true }
//     const handleKeyUp = (e) => { keys.current[e.key.toLowerCase()] = false }

//     window.addEventListener('keydown', handleKeyDown)
//     window.addEventListener('keyup', handleKeyUp)
//     return () => {
//       window.removeEventListener('keydown', handleKeyDown)
//       window.removeEventListener('keyup', handleKeyUp)
//     }
//   }, [])

//   const firePos = new THREE.Vector3(0, 0.5, -5)
//   const floodPos = new THREE.Vector3(5, 0.5, 0)
//   const safeZone = new THREE.Vector3(-5, 0.5, 5)

//   useFrame((state, delta) => {
//     if (!ref.current) return

//     const vel = new THREE.Vector3()
//     if (keys.current['w']) vel.z -= speed * delta
//     if (keys.current['s']) vel.z += speed * delta
//     if (keys.current['a']) vel.x -= speed * delta
//     if (keys.current['d']) vel.x += speed * delta

//     // Rotate movement with camera
//     const cam = state.camera
//     const dir = new THREE.Vector3()
//     cam.getWorldDirection(dir)
//     dir.y = 0
//     dir.normalize()

//     const right = new THREE.Vector3()
//     right.crossVectors(dir, new THREE.Vector3(0, 1, 0))

//     const move = new THREE.Vector3()
//     move.addScaledVector(dir, -vel.z)
//     move.addScaledVector(right, vel.x)

//     api.position.set(
//       ref.current.position.x + move.x,
//       ref.current.position.y,
//       ref.current.position.z + move.z
//     )

//     // Hazard collision
//     const playerPos = ref.current.position
//     if (playerPos.distanceTo(firePos) < 1) onScore(-1)
//     if (playerPos.distanceTo(floodPos) < 1) onScore(-1)
//     if (playerPos.distanceTo(safeZone) < 1) onScore(1)
//   })

//   return (
//     <mesh ref={ref} castShadow>
//       <capsuleGeometry args={[0.25, 0.75, 4, 8]} />
//       <meshStandardMaterial color="#FFD700" />
//     </mesh>
//   )
// }







// /src/components/Player.jsx

import React, { useEffect, useRef, useState } from 'react';
import { useSphere } from '@react-three/cannon';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const useKeyboardControls = () => {
  const keys = useRef({});
  useEffect(() => {
    const onKeyDown = (e) => (keys.current[e.key.toLowerCase()] = true);
    const onKeyUp = (e) => (keys.current[e.key.toLowerCase()] = false);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);
  return keys;
};

export default function Player({ onReachSafeZone, setInventory, inventory, onExtinguishFire }) {
  // const { camera } = useThree();
  // const keys = useKeyboardControls();
  // const speed = 6;

  const { camera, scene } = useThree();
  const [highlighted, setHighlighted] = useState(null);
  const raycaster = new THREE.Raycaster();
  const keys = useKeyboardControls();
  const speed = 6;

  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: 'Dynamic',
    position: [0, 1, 8],
  }));

  const safeZone = new THREE.Vector3(-8, 1, 0);

  useFrame(() => {
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), forward).normalize();

    const velocity = new THREE.Vector3();
    if (keys.current['w']) velocity.add(forward);
    if (keys.current['s']) velocity.sub(forward);
    if (keys.current['a']) velocity.add(right);
    if (keys.current['d']) velocity.sub(right);

    velocity.normalize().multiplyScalar(speed);
    api.velocity.set(velocity.x, 0, velocity.z);

    ref.current.getWorldPosition(camera.position);

    // Check if player is under the safe desk
    api.position.subscribe(pos => {
      if (new THREE.Vector3(...pos).distanceTo(safeZone) < 1.5) {
        onReachSafeZone();
      }
    });


    // Raycasting from camera center
    raycaster.setFromCamera({ x: 0, y: 0 }, camera);
    const intersects = raycaster.intersectObjects(scene.children);

    let isHighlighting = false;
    for (const intersect of intersects) {
      if (intersect.distance < 3 && intersect.object.userData.type === 'extinguisher') {
        setHighlighted(intersect.object.userData.type);
        isHighlighting = true;
        break; // Stop after finding the first interactable
      }
    }
    if (!isHighlighting) setHighlighted(null);

    // Using the extinguisher
    if (inventory.hasExtinguisher) {
      // Logic to check if raycaster is hitting the fire
      const fireIntersect = intersects.find(i => i.object.userData.type === 'fire');
      if (fireIntersect && fireIntersect.distance < 5) {
        // In a real game, you'd reduce the fire's "health" here
        // For our simulation, we'll just call the success state
        onExtinguishFire();
      }
    }

  });

  // Handle 'E' key press for interaction
  useEffect(() => {
    const handleInteract = (e) => {
      if (e.key.toLowerCase() === 'e' && highlighted === 'extinguisher') {
        // Update inventory state in the parent
        setInventory({ hasExtinguisher: true });

        // Find and remove the object from the scene
        const extinguisher = scene.getObjectByProperty('userData', { type: 'extinguisher' });
        if (extinguisher) {
          extinguisher.removeFromParent();
          // In a real game with cannon.js, you'd also need to remove the physics body.
          // For simplicity here, we are just removing the visual mesh.
        }
      }
    };
    window.addEventListener('keydown', handleInteract);
    return () => window.removeEventListener('keydown', handleInteract);
  }, [highlighted, setInventory, scene]);
  
  // return <mesh ref={ref} />;

  return <mesh ref={ref} />;
}