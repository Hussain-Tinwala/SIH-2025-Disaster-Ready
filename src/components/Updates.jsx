// import React from 'react'
// import { motion } from 'framer-motion'

// const posts = [
//   { date: 'Aug 2025', title: 'Virtual flood drill: 500+ students across Mumbai', short: 'Major participation & insightful analytics.' },
//   { date: 'Jul 2025', title: 'Blog: Region-based hazard simulation', short: 'Why location matters when teaching preparedness.' },
//   { date: 'Jun 2025', title: 'Release 2.1', short: 'Added wildfire scenarios & improved graphics.' }
// ]

// export default function Updates() {
//   return (
//     <div className="max-w-5xl mx-auto px-6">
//       <motion.h3 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-drRed mb-6 text-center">Latest Updates</motion.h3>

//       <div className="space-y-4">
//         {posts.map((p, i) => (
//           <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-4 rounded-lg bg-black/60">
//             <div className="flex items-center justify-between">
//               <div>
//                 <div className="text-sm text-gray-400">{p.date}</div>
//                 <div className="font-semibold">{p.title}</div>
//                 <div className="text-sm text-gray-300">{p.short}</div>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   )
// }





import React from 'react';
import { motion } from 'framer-motion';
import './Updates.css'; // Create this new CSS file

const posts = [
  { date: 'Aug 2025', title: 'Virtual Flood Drill: 500+ Students Across Mumbai', short: 'Major participation with insightful analytics and positive feedback.' },
  { date: 'Jul 2025', title: 'Blog: Region-Based Hazard Simulation Released', short: 'Exploring why location-specific context matters when teaching preparedness.' },
  { date: 'Jun 2025', title: 'Release 2.1 Deployed', short: 'Introducing new wildfire scenarios, enhanced graphics, and performance improvements.' }
];

export default function Updates() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-6">
      <motion.h3
        className="text-3xl md:text-4xl font-bold text-drRed mb-12 text-center updates-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        Latest Updates
      </motion.h3>

      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {posts.map((p, i) => (
          <motion.div key={i} className="update-card" variants={itemVariants}>
            <div className="date-tag">
              {p.date}
            </div>
            <div className="update-content">
              <h5 className="update-title">{p.title}</h5>
              <p className="update-short">{p.short}</p>
            </div>
            <div className="read-more-arrow">
              <span>&rarr;</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}