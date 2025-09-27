import { useState } from 'react'

export default function EarthquakeScenario() {
  const [score, setScore] = useState(0)
  const [step, setStep] = useState(0)

  const handleAction = (action) => {
    // Example logic
    if(step === 0 && action === 'evacuate') setScore(score + 10)
    else if(step === 0 && action === 'panic') setScore(score - 5)
    setStep(step + 1)
  }

  return (
    <div className="w-full h-screen relative bg-gray-900 text-white">
      <h1 className="text-3xl p-4">Earthquake Drill</h1>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-4">
        <button onClick={() => handleAction('evacuate')} className="bg-drYellow px-4 py-2 rounded">Evacuate</button>
        <button onClick={() => handleAction('panic')} className="bg-drRed px-4 py-2 rounded">Panic</button>
      </div>
      <p className="absolute top-20 left-1/2 transform -translate-x-1/2">Score: {score}</p>
    </div>
  )
}
