// // /src/components/HUD.jsx
// export default function HUD({ score, step }) {
//   return (
//     <div className="absolute top-5 left-5 flex gap-6 text-white font-bold">
//       <div>Score: {score}</div>
//       <div>Step: {step + 1}</div>
//     </div>
//   )
// }



// /src/components/HUD.jsx

import React from 'react';

const FullScreenMessage = ({ title, message, buttonText, onButtonClick }) => (
  <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white z-50">
    <h2 className="text-6xl font-black text-drRed mb-4">{title}</h2>
    <p className="text-xl mb-8">{message}</p>
    {onButtonClick && (
      <button onClick={onButtonClick} className="px-6 py-3 rounded-full bg-drYellow text-drBlue font-semibold">
        {buttonText}
      </button>
    )}
  </div>
);

export default function HUD({ gameState, timer, onExit, inventory, objective, highlighted }) {
  return (
    <>
      {/* Intro Cinematic Letterbox */}
      {gameState === 'intro' && (
        <>
          <div className="absolute top-0 left-0 w-full h-1/4 bg-black z-40"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/4 bg-black z-40"></div>
        </>
      )}

      {/* Gameplay UI */}
      {/* {gameState === 'playing' && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white text-center z-40">
          <div className="text-5xl font-black text-drRed">{timer}</div>
          <div className="text-xl">GET UNDER THE TEACHER'S DESK!</div>
        </div>
      )} */}
      {gameState === 'playing' && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white text-center z-40">
          <div className="text-5xl font-black text-drRed">{timer}</div>
          <div className="text-xl">{objective}</div>
        </div>
      )}

      {/* Inventory UI */}
      {inventory.hasExtinguisher && (
        <div className="absolute bottom-8 right-8 z-40 bg-black/50 p-4 rounded-lg">
          <span className="text-4xl">🧯</span>
        </div>
      )}
      
      {/* Interaction Prompt */}
      {highlighted === 'extinguisher' && (
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center z-40 pointer-events-none">
           <div className="text-2xl font-bold">[E]</div>
           <div>Pick up Fire Extinguisher</div>
         </div>
      )}

      {/* Crosshair (show only when not highlighting) */}
      {gameState === 'playing' && !highlighted && <div className="crosshair">+</div>}

      {/* Result Screens */}
      {gameState === 'success' && (
        <FullScreenMessage 
          title="SUCCESS" 
          message="You reached the safe zone in time. Well done."
          buttonText="Return to Menu"
          onButtonClick={onExit} // This prop will need to be passed down from App.jsx
        />
      )}
      {gameState === 'fail' && (
        <FullScreenMessage 
          title="FAILED" 
          message="You ran out of time. In a real disaster, every second counts."
          buttonText="Try Again"
          onButtonClick={onExit} // This prop will need to be passed down from App.jsx
        />
      )}

      {/* Crosshair for playing state */}
      {gameState === 'playing' && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-3xl pointer-events-none z-40">+</div>}
    </>
  );
}