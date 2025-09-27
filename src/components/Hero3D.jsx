// /src/components/Hero3D.jsx
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html, Environment, useGLTF } from '@react-three/drei'
import { useState } from 'react'

function IslandScene() {
  const island = useGLTF('/models/island.glb') // placeholder model

  return <primitive object={island.scene} scale={0.5} />
}

export default function Hero3D({ onStart }) {
  return (
    <div className="w-full h-screen relative">
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} />
        <Environment preset="city" />
        <IslandScene />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>

      <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/30">
        <h1 className="text-5xl font-extrabold text-drYellow mb-6 text-center">
          Disaster Ready
        </h1>
        <p className="text-white text-lg mb-8 text-center max-w-xl">
          Learn Disaster Preparedness the Fun Way!
        </p>
        <button
          onClick={onStart}
          className="bg-drYellow text-drBlue px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition"
        >
          Start Drill
        </button>
      </div>
    </div>
  )
}
