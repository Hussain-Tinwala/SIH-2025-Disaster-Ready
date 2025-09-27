// import React from 'react'
// import { motion } from 'framer-motion'

// export default function Trailer() {
//   return (
//     <div className="max-w-6xl mx-auto px-6 text-center">
//       <motion.h3 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold text-drRed mb-6">Watch Disaster Ready</motion.h3>

//       <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="rounded-2xl overflow-hidden shadow-2xl bg-black/80">
//         <video controls className="w-full h-auto max-h-[60vh]" src="/videos/trailer.mp4">
//           Your browser does not support the video tag.
//         </video>
//       </motion.div>

//       <p className="mt-4 text-gray-300">Trailer • 2:00 minutes • Demo of drills, dashboards and gameplay.</p>
//     </div>
//   )
// }




import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Trailer.css'; // Create this new CSS file

export default function Trailer() {
  const [isPlaying, setIsPlaying] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-6 text-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h3 className="text-3xl md:text-4xl font-bold text-drYellow mb-8 trailer-title">
          Witness the Simulation
        </h3>

        <div className="trailer-viewer">
          <AnimatePresence>
            {!isPlaying && (
              <motion.div
                className="poster-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <button
                  onClick={() => setIsPlaying(true)}
                  className="play-button"
                  aria-label="Play Trailer"
                >
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    <polygon points="40,30 70,50 40,70" className="play-icon" />
                    <circle cx="50" cy="50" r="48" className="play-circle" />
                  </svg>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {isPlaying ? (
            <video
              className="w-full h-auto video-player"
              src="/videos/trailer.mp4"
              controls
              autoPlay
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            // This is the poster image that shows before playing
            <div className="poster-image"></div>
          )}
        </div>

        <p className="mt-6 text-gray-400">
          Official Trailer • 2:00 minutes • Gameplay & Features Overview
        </p>
      </motion.div>
    </div>
  );
}