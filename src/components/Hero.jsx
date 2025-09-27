// import React, { useEffect, useRef } from 'react';
// import { motion } from 'framer-motion';
// import { gsap } from 'gsap';
// import './Hero.css'; // We'll need this for the advanced styling

// export default function Hero() {
//   const sceneRef = useRef(null);

//   // This hook sets up the GSAP parallax animation
//   useEffect(() => {
//     const scene = sceneRef.current;
//     if (!scene) return;

//     const handleMouseMove = (e) => {
//       const { clientX, clientY, currentTarget } = e;
//       const { clientWidth, clientHeight } = currentTarget;

//       // Calculate mouse position from -0.5 to 0.5
//       const x = (clientX / clientWidth) - 0.5;
//       const y = (clientY / clientHeight) - 0.5;

//       // Animate layers with different strengths for a 3D effect
//       gsap.to('[data-layer="1"]', { x: -x * 30, y: -y * 10, ease: 'power2.out', duration: 1.5 });
//       gsap.to('[data-layer="2"]', { x: -x * 60, y: -y * 20, ease: 'power2.out', duration: 1.5 });
//       gsap.to('[data-layer="3"]', { x: -x * 100, y: -y * 40, ease: 'power2.out', duration: 1.5 });
//     };

//     scene.addEventListener('mousemove', handleMouseMove);

//     // Cleanup function
//     return () => {
//       scene.removeEventListener('mousemove', handleMouseMove);
//     };
//   }, []);

//   // Framer Motion variants for the entrance animation
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.4, delayChildren: 0.5 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 40 },
//     visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
//   };

//   return (
//     <div ref={sceneRef} className="hero-scene">
//       {/* Layer 1: Farthest particles */}
//       <div data-layer="1" className="layer particles-far"></div>
      
//       {/* Layer 2: Closer particles */}
//       <div data-layer="2" className="layer particles-near"></div>
      
//       {/* Layer 3: Main Content */}
//       <div data-layer="3" className="layer content-layer">
//         <motion.div
//           className="content-container"
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//         >
//           <motion.h1 variants={itemVariants} className="hero-title">
//             Prepare for the Unforeseen
//           </motion.h1>

//           <motion.p variants={itemVariants} className="hero-subtitle">
//             Experience realistic disaster simulations. Build life-saving skills with{' '}
//             <span className="font-bold text-drRed">Disaster Ready</span>, the immersive educational game.
//           </motion.p>

//           <motion.div variants={itemVariants} className="mt-10 flex gap-4">
//             <a href="#play" className="hero-button primary">
//               <span>Start a Drill</span>
//             </a>
//             <a href="#features" className="hero-button secondary">
//               <span>Learn More</span>
//             </a>
//           </motion.div>
//         </motion.div>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import './Hero.css'; // The CSS file will bring the new theme to life

// A component to generate our CSS-only embers
const EmberParticles = ({ count = 20 }) => {
  const embers = [];
  for (let i = 0; i < count; i++) {
    embers.push(<div className="ember" key={i}></div>);
  }
  return <div className="ember-container">{embers}</div>;
};

export default function Hero({ onStartClick }) {
  const sceneRef = useRef(null);

  // This hook sets up the GSAP parallax animation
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
      gsap.to('[data-layer="3"]', { x: -x * 100, y: -y * 40, ease: 'power2.out', duration: 1.5 });
    };

    scene.addEventListener('mousemove', handleMouseMove);
    return () => scene.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Framer Motion variants for the entrance animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.4, delayChildren: 0.5 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div ref={sceneRef} className="hero-scene">
      {/* Layer 1: Farthest, slowest embers */}
      <div data-layer="1" className="layer">
        <EmberParticles count={20} />
      </div>

      {/* Layer 2: Closer, faster embers */}
      <div data-layer="2" className="layer">
        <EmberParticles count={15} />
      </div>

      {/* Layer 3: Main Content */}
      <div data-layer="3" className="layer content-layer">
        <motion.div
          className="content-container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            The World is Unpredictable. Your Readiness Shouldn't Be.
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            Face realistic disaster simulations. Build life-saving skills with{' '}
            <span className="font-bold text-drYellow">Disaster Ready</span> — the future of safety education.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-12 flex gap-4">
            {/* <a href="#play" className="hero-button">
              <span>Enter Simulation</span>
            </a> */}
            <button onClick={onStartClick} className="hero-button">
              <span>Enter Simulation</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}