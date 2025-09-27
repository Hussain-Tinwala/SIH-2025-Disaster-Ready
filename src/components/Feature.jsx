// import React from 'react'
// import { motion } from 'framer-motion'

// export default function Feature({ title, desc, icon = '⭐', flipped = false }) {
//   return (
//     <motion.div
//       className={`flex flex-col md:flex-row items-center gap-8 ${flipped ? 'md:flex-row-reverse' : ''}`}
//       initial={{ opacity: 0, y: 40 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.6 }}
//     >
//       <div className="md:w-1/2 w-full">
//         <div className="h-64 rounded-2xl overflow-hidden bg-gradient-to-tr from-gray-800 to-black flex items-center justify-center text-6xl">
//           {icon}
//         </div>
//       </div>

//       <div className="md:w-1/2 w-full">
//         <h4 className="text-2xl font-bold mb-3">{title}</h4>
//         <p className="text-gray-300">{desc}</p>
//       </div>
//     </motion.div>
//   )
// }




// import React from 'react';
// import { motion } from 'framer-motion';
// import './Feature.css'; // Don't forget to create this new CSS file

// export default function Feature({ title, desc, icon = '⭐', flipped = false }) {
  
//   // For a truly professional look, consider using an icon library like react-icons
//   // Example: import { FaGlobe } from 'react-icons/fa'; and pass <FaGlobe /> as the icon prop.

//   const cardVariants = {
//     hidden: { opacity: 0, y: 50, scale: 0.95 },
//     visible: { 
//       opacity: 1, 
//       y: 0, 
//       scale: 1,
//       transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
//     },
//   };

//   return (
//     // The parent div in App.jsx should be a flex container for alignment to work
//     <motion.div
//       className={`feature-card ${flipped ? 'md:self-end' : 'md:self-start'}`}
//       variants={cardVariants}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.3 }}
//       whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
//     >
//       <div className="card-content">
//         <div className="icon-container">
//           {icon}
//         </div>
//         <div className="text-content">
//           <h4 className="text-2xl font-bold mb-3 text-drYellow">{title}</h4>
//           <p className="text-gray-300">{desc}</p>
//         </div>
//       </div>
//     </motion.div>
//   );
// }




import React from 'react';
import { motion } from 'framer-motion';
import './Feature.css'; // We'll update this file with the new styles

export default function Feature({ title, desc, flipped = false }) {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.2, // This will animate the core and text separately
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className={`feature-container ${flipped ? 'md:flex-row-reverse' : 'md:flex-row'}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      {/* --- The "Pulsating Core" Visual --- */}
      <motion.div variants={itemVariants} className="feature-visual">
        <div className="feature-core">
          <div className="core-glow"></div>
          <div className="core-flare"></div>
          <div className="core-center"></div>
        </div>
      </motion.div>

      {/* --- The Illuminated Text Content --- */}
      <motion.div variants={itemVariants} className="feature-text">
        <h4 className="feature-title">{title}</h4>
        <p className="feature-desc">{desc}</p>
      </motion.div>
    </motion.div>
  );
}