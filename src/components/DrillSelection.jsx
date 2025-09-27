// // /src/components/DrillSelection.jsx
// export default function DrillSelection({ onSelect }) {
//   const drills = ['Earthquake', 'Flood', 'Fire']

//   return (
//     <div className="w-full h-screen flex flex-col items-center justify-center bg-drBlue text-white">
//       <h2 className="text-4xl font-bold mb-6">Select a Disaster Drill</h2>
//       <div className="flex gap-6">
//         {drills.map((drill) => (
//           <button
//             key={drill}
//             onClick={() => onSelect(drill)}
//             className="bg-drYellow text-drBlue px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
//           >
//             {drill}
//           </button>
//         ))}
//       </div>
//     </div>
//   )
// }








// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { gsap } from 'gsap';
// import { MdWhatshot, MdWaves, MdOutlineCropSquare } from 'react-icons/md'; // Icons for the cards
// import './DrillSelection.css'; // The new CSS for our Holo-Deck

// import { useNavigate } from 'react-router-dom';

// // Expanded drill data with icons
// const drills = [
//   {
//     id: 'earthquake',
//     title: 'Seismic Event',
//     desc: 'Practice drop, cover, and hold on in a collapsing environment.',
//     icon: <MdOutlineCropSquare />,
//   },
//   {
//     id: 'fire',
//     title: 'Urban Inferno',
//     desc: 'Navigate a smoke-filled building and operate a fire extinguisher.',
//     icon: <MdWhatshot />,
//   },
//   {
//     id: 'flood',
//     title: 'Flash Flood',
//     desc: 'Identify hazards and reach higher ground before the water rises.',
//     icon: <MdWaves />,
//   },
// ];

// export default function DrillSelection() {
//   const [activeIndex, setActiveIndex] = useState(1); // Start with the middle card
//   const sceneRef = useRef(null);
//   const navigate = useNavigate();

//   // GSAP Parallax Effect for depth
//   useEffect(() => {
//     const scene = sceneRef.current;
//     if (!scene) return;
//     const handleMouseMove = (e) => {
//       const { clientX, clientY, currentTarget } = e;
//       const { clientWidth, clientHeight } = currentTarget;
//       const x = (clientX / clientWidth) - 0.5;
//       const y = (clientY / clientHeight) - 0.5;
//       gsap.to('[data-layer="1"]', { x: -x * 30, y: -y * 10, ease: 'power2.out', duration: 1.5 });
//       gsap.to('[data-layer="2"]', { x: -x * 60, y: -y * 20, ease: 'power2.out', duration: 1.5 });
//     };
//     scene.addEventListener('mousemove', handleMouseMove);
//     return () => scene.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   const nextDrill = () => setActiveIndex((prev) => (prev + 1) % drills.length);
//   const prevDrill = () => setActiveIndex((prev) => (prev - 1 + drills.length) % drills.length);

//   // Function to determine the card's 3D style
//   const getCardStyle = (index) => {
//     const offset = index - activeIndex;
//     if (offset === 0) return { transform: 'translateX(0) translateZ(0) rotateY(0)', opacity: 1, zIndex: 3 };
//     if (offset === 1 || offset === -2) return { transform: 'translateX(40%) translateZ(-150px) rotateY(-30deg)', opacity: 0.7, zIndex: 2 };
//     if (offset === -1 || offset === 2) return { transform: 'translateX(-40%) translateZ(-150px) rotateY(30deg)', opacity: 0.7, zIndex: 2 };
//     return { transform: `translateX(${offset * 40}%) translateZ(-500px)`, opacity: 0, zIndex: 1 };
//   };

//   const activeDrillId = drills[activeIndex].id;

//   return (
//     <motion.div
//       className="drill-selection-screen"
//       ref={sceneRef}
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.8 }}
//     >
//       {/* Layer 1: Background Effects */}
//       <div data-layer="1" className="background-effects-layer">
//         <AnimatePresence>
//           {activeDrillId === 'fire' && <motion.div key="fire" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fire-embers"></motion.div>}
//           {activeDrillId === 'flood' && <motion.div key="flood" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flood-mist"></motion.div>}
//           {activeDrillId === 'earthquake' && <motion.div key="earthquake" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="earthquake-dust"></motion.div>}
//         </AnimatePresence>
//       </div>

//       {/* Layer 2: Main Content */}
//       <div data-layer="2" className="content-layer">
//         <h2 className="selection-title">Mission Briefing</h2>
//         <p className="selection-subtitle">Select your training simulation</p>

//         <div className="holo-deck">
//           {drills.map((drill, index) => (
//             <motion.div
//               key={drill.id}
//               onClick={() => navigate(`/scenario/${drill.id}`)}
//               className={`holo-deck-card ${drill.id}`}
//               animate={getCardStyle(index)}
//               transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
//             >
//               <div className="card-icon">{drill.icon}</div>
//               <h3 className="card-title">{drill.title}</h3>
//               <p className="card-desc">{drill.desc}</p>
//               <AnimatePresence>
//                 {index === activeIndex && (
//                   <motion.button
//                     className="launch-button"
//                     onClick={() => onSelect(drill)}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
//                     exit={{ opacity: 0, y: 10 }}
//                   >
//                     Launch Simulation
//                   </motion.button>
//                 )}
//               </AnimatePresence>
//             </motion.div>
//           ))}
//         </div>

//         <div className="navigation-arrows">
//           <button onClick={prevDrill} className="nav-arrow">&larr;</button>
//           <button onClick={nextDrill} className="nav-arrow">&rarr;</button>
//         </div>
//       </div>
//     </motion.div>
//   );
// }





// // /src/components/DrillSelection.jsx

// import React, { useState, useEffect, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { gsap } from 'gsap';
// // CORRECTED: Using Md icons from Material Design set
// import { MdWhatshot, MdWaves, MdOutlineCropSquare } from 'react-icons/md';
// import { useNavigate } from 'react-router-dom';
// import './DrillSelection.css';

// // Expanded drill data with corrected icons
// const drills = [
//   {
//     id: 'earthquake',
//     title: 'Seismic Event',
//     desc: 'Practice drop, cover, and hold on in a collapsing environment.',
//     icon: <MdOutlineCropSquare />,
//   },
//   {
//     id: 'fire',
//     title: 'Urban Inferno',
//     desc: 'Navigate a smoke-filled building and operate a fire extinguisher.',
//     icon: <MdWhatshot />,
//   },
//   {
//     id: 'flood',
//     title: 'Flash Flood',
//     desc: 'Identify hazards and reach higher ground before the water rises.',
//     icon: <MdWaves />,
//   },
// ];

// // CHANGE #1: The 'onSelect' prop is completely removed.
// export default function DrillSelection() {
//   const [activeIndex, setActiveIndex] = useState(1);
//   const sceneRef = useRef(null);
//   const navigate = useNavigate();

//   // ... (useEffect for GSAP and next/prev functions are all correct) ...
//   useEffect(() => {
//     const scene = sceneRef.current;
//     if (!scene) return;
//     const handleMouseMove = (e) => {
//       const { clientX, clientY, currentTarget } = e;
//       const { clientWidth, clientHeight } = currentTarget;
//       const x = (clientX / clientWidth) - 0.5;
//       const y = (clientY / clientHeight) - 0.5;
//       gsap.to('[data-layer="1"]', { x: -x * 30, y: -y * 10, ease: 'power2.out', duration: 1.5 });
//       gsap.to('[data-layer="2"]', { x: -x * 60, y: -y * 20, ease: 'power2.out', duration: 1.5 });
//     };
//     scene.addEventListener('mousemove', handleMouseMove);
//     return () => scene.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   const nextDrill = () => setActiveIndex((prev) => (prev + 1) % drills.length);
//   const prevDrill = () => setActiveIndex((prev) => (prev - 1 + drills.length) % drills.length);

//   const getCardStyle = (index) => {
//     // ... (this function is correct)
//   };

//   const activeDrillId = drills[activeIndex].id;

//   return (
//     <motion.div
//       className="drill-selection-screen"
//       ref={sceneRef}
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.8 }}
//     >
//       {/* ... (background and content layers are correct) ... */}

//       <div className="holo-deck">
//         {drills.map((drill, index) => (
//           <motion.div
//             key={drill.id}
//             // CHANGE #2: The onClick handler is removed from the parent card to avoid conflicts.
//             className={`holo-deck-card ${drill.id}`}
//             animate={getCardStyle(index)}
//             transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
//           >
//             <div className="card-icon">{drill.icon}</div>
//             <h3 className="card-title">{drill.title}</h3>
//             <p className="card-desc">{drill.desc}</p>
//             <AnimatePresence>
//               {index === activeIndex && (
//                 <motion.button
//                   className="launch-button"
//                   // CHANGE #3: The button now correctly uses navigate.
//                   onClick={() => navigate(`/scenario/${drill.id}`)}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
//                   exit={{ opacity: 0, y: 10 }}
//                 >
//                   Launch Simulation
//                 </motion.button>
//               )}
//             </AnimatePresence>
//           </motion.div>
//         ))}
//       </div>
//       {/* ... (navigation arrows are correct) ... */}
//     </motion.div>
//   );
// }






// /src/components/DrillSelection.jsx

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { MdWhatshot, MdWaves, MdOutlineCropSquare } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import './DrillSelection.css';
import { drills } from '../data/drills';

// const drills = [
//   {
//     id: 'earthquake',
//     title: 'Seismic Event',
//     desc: 'Practice drop, cover, and hold on in a collapsing environment.',
//     icon: <MdOutlineCropSquare />,
//   },
//   {
//     id: 'fire',
//     title: 'Urban Inferno',
//     desc: 'Navigate a smoke-filled building and operate a fire extinguisher.',
//     icon: <MdWhatshot />,
//   },
//   {
//     id: 'flood',
//     title: 'Flash Flood',
//     desc: 'Identify hazards and reach higher ground before the water rises.',
//     icon: <MdWaves />,
//   },
// ];

export default function DrillSelection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const sceneRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const handleMouseMove = (e) => {
      const { clientX, clientY, currentTarget } = e;
      const { clientWidth, clientHeight } = currentTarget;
      const x = (clientX / clientWidth) - 0.5;
      const y = (clientY / clientHeight) - 0.5;
      gsap.to('[data-layer="1"]', { x: -x * 30, y: -y * 10, ease: 'power2.out', duration: 1.5 });
      gsap.to('[data-layer="2"]', { x: -x * 60, y: -y * 20, ease: 'power2.out', duration: 1.5 });
    };
    scene.addEventListener('mousemove', handleMouseMove);
    return () => scene.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const nextDrill = () => setActiveIndex((prev) => (prev + 1) % drills.length);
  const prevDrill = () => setActiveIndex((prev) => (prev - 1 + drills.length) % drills.length);

  // This is the complete function to calculate the 3D style for each card
  const getCardStyle = (index) => {
    const offset = index - activeIndex;
    if (offset === 0) return { transform: 'translateX(0) translateZ(0) rotateY(0)', opacity: 1, zIndex: 3 };
    if (offset === 1 || offset === -2) return { transform: 'translateX(40%) translateZ(-150px) rotateY(-30deg)', opacity: 0.7, zIndex: 2 };
    if (offset === -1 || offset === 2) return { transform: 'translateX(-40%) translateZ(-150px) rotateY(30deg)', opacity: 0.7, zIndex: 2 };
    return { transform: `translateX(${offset * 40}%) translateZ(-500px)`, opacity: 0, zIndex: 1 };
  };

  // Using optional chaining (?) for safety
  const activeDrillId = drills[activeIndex]?.id;

  return (
    <motion.div
      className="drill-selection-screen"
      ref={sceneRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Layer 1: Background Effects (This was missing) */}
      <div data-layer="1" className="background-effects-layer">
        <AnimatePresence>
          {activeDrillId === 'fire' && <motion.div key="fire" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fire-embers"></motion.div>}
          {activeDrillId === 'flood' && <motion.div key="flood" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flood-mist"></motion.div>}
          {activeDrillId === 'earthquake' && <motion.div key="earthquake" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="earthquake-dust"></motion.div>}
        </AnimatePresence>
      </div>

      {/* Layer 2: Main Content (This was missing) */}
      <div data-layer="2" className="content-layer">
        <h2 className="selection-title">Mission Briefing</h2>
        <p className="selection-subtitle">Select your training simulation</p>

        <div className="holo-deck">
          {drills.map((drill, index) => (
            <motion.div
              key={drill.id}
              className={`holo-deck-card ${index === activeIndex ? 'active' : ''}`}
              animate={getCardStyle(index)}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className="card-content">
                <div className="card-icon">{drill.icon}</div>
                <h3 className="card-title">{drill.title}</h3>
                <p className="card-desc">{drill.desc}</p>
                <AnimatePresence>
                  {index === activeIndex && (
                    <motion.button
                      className="launch-button"
                      onClick={() => navigate(`/scenario/${drill.id}`)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      Launch Simulation
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="navigation-arrows">
          <button onClick={prevDrill} className="nav-arrow">&larr;</button>
          <button onClick={nextDrill} className="nav-arrow">&rarr;</button>
        </div>
      </div>
    </motion.div>
  );
}