// import React from 'react'
// import { motion } from 'framer-motion'

// const quotes = [
//   { text: "This game made disaster drills exciting for our students. Participation is up and everyone knows what to do.", author: "Ms. Sharma — Principal" },
//   { text: "An exceptional tool that gives realistic practice without real-world risk. Highly recommended for schools.", author: "Dr. Rao — Disaster Expert" },
//   { text: "I taught my family earthquake safety after playing this — now we have a plan.", author: "Priya — Grade 10 Student" }
// ]

// export default function Testimonials() {
//   return (
//     <div className="max-w-6xl mx-auto px-6 text-center">
//       <motion.h3 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-drYellow mb-8">What Educators & Students Say</motion.h3>

//       <div className="grid md:grid-cols-3 gap-6">
//         {quotes.map((q, i) => (
//           <motion.blockquote key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-black/50 p-6 rounded-2xl">
//             <p className="italic text-gray-200">“{q.text}”</p>
//             <footer className="mt-4 text-sm text-gray-400">— {q.author}</footer>
//           </motion.blockquote>
//         ))}
//       </div>
//     </div>
//   )
// }




import React from 'react';
import { motion } from 'framer-motion';
import './Testimonials.css'; // Create this new CSS file

const quotes = [
  { text: "This game made disaster drills exciting for our students. Participation is up and everyone knows what to do.", author: "Ms. Sharma — Principal" },
  { text: "An exceptional tool that gives realistic practice without real-world risk. Highly recommended for all schools.", author: "Dr. Rao — Disaster Expert" },
  { text: "I taught my family earthquake safety after playing this — now we have a plan and feel much safer.", author: "Priya — Grade 10 Student" }
];

export default function Testimonials() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Each card will animate 0.3s after the previous one
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-6 text-center">
      <motion.h3
        className="text-3xl md:text-4xl font-bold text-drYellow mb-12 testimonial-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        What Educators & Students Say
      </motion.h3>

      <motion.div
        className="grid md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {quotes.map((q, i) => (
          <motion.blockquote key={i} className="testimonial-card" variants={cardVariants}>
            <span className="quote-background-mark">“</span>
            <p className="quote-text">“{q.text}”</p>
            <footer className="quote-author">— {q.author}</footer>
          </motion.blockquote>
        ))}
      </motion.div>
    </div>
  );
}