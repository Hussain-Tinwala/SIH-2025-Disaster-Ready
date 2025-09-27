// import React from 'react'
// import Navbar from './components/Navbar'
// import Hero from './components/Hero'
// import Feature from './components/Feature'
// import Trailer from './components/Trailer'
// import Testimonials from './components/Testimonials'
// import Updates from './components/Updates'
// import { motion } from "framer-motion";
// import DrillSelection from './components/DrillSelection';

// export default function App() {
//     const [stage, setStage] = useState('landing'); // landing / drillSelect / scenario
//     const [selectedDrill, setSelectedDrill] = useState(null);

//     // 1. Create a function to handle the state change
//     const handleStart = () => {
//         setStage('drillSelect');
//     };

//     const handleDrillSelect = (drill) => {
//         setSelectedDrill(drill);
//         setStage('scenario');
//         // We will build the 'scenario' stage next
//     };

//     return (
//         <className = "min-h-screen text-white">
//             {/* Conditionally render based on the stage */ }

//       {
//         stage === 'landing' && (
//             <>
//                 {/* <Navbar /> */}
//                 <Navbar onPlayNowClick={handleStart} />
//                 <main className="relative">
//                     <section className="h-screen relative section-snap">
//                         <Hero />
//                     </section>

//                     {/* <section id="features" className="min-h-screen py-20 section-snap bg-black/60">
//           <div className="max-w-7xl mx-auto px-6"> */}

//                     {/* // AFTER */}
//                     <section id="features" className="relative min-h-screen py-20 section-snap">
//                         {/* This div creates the frosted glass effect over our animated background */}
//                         <div className="absolute inset-0 bg-black/50 backdrop-blur-lg"></div>

//                         {/* The rest of your features content will go inside this relative div */}
//                         <div className="relative max-w-7xl mx-auto px-6">
//                             <h2 className="text-center text-3xl md:text-4xl font-bold text-drYellow mb-12">Key Features</h2>

//                             <div className="grid gap-20">
//                                 <Feature title="Interactive Modules" desc="Hands-on simulations for earthquakes, floods, and fires. Practice drills that mirror real procedures." icon="🌍" />
//                                 <Feature title="Region-Specific Alerts" desc="Scenarios adapt to your region and weather. Context-aware drills increase relevance." icon="📡" flipped />
//                                 <Feature title="Gamified Learning" desc="Points, badges, and missions keep students engaged while measuring learning outcomes." icon="🏆" />
//                                 <Feature title="Emergency Communication Tools" desc="Simulate messaging, reunification, and coordination between students, teachers, and responders." icon="📱" flipped />
//                                 <Feature title="Admin Dashboard" desc="Educators schedule drills, track performance and export readiness reports." icon="📊" />
//                             </div>
//                         </div>
//                     </section>

//                     <section id="media" className="min-h-screen py-20 section-snap">
//                         <Trailer />
//                     </section>

//                     {/* <section id="testimonials" className="min-h-screen py-20 section-snap bg-gray-900/60"> */}
//                     <section id="testimonials" className="relative min-h-screen py-20 section-snap">
//                         <div className="absolute inset-0 bg-black/60 backdrop-blur-lg"></div>
//                         <div className="relative">
//                             {/* ... your Testimonials component will be here ... */}
//                             <Testimonials />
//                         </div>
//                     </section>

//                     {/* <section id="updates" className="min-h-screen py-20 section-snap"> */}
//                     <section id="updates" className="relative min-h-screen py-20 section-snap">
//                         <div className="absolute inset-0 bg-black/60 backdrop-blur-lg"></div>
//                         <div className="relative">
//                             <Updates />
//                         </div>
//                     </section>

//                     {/* <section className="min-h-screen py-28 section-snap bg-gradient-to-r from-drRed to-drYellow">
//           <div className="max-w-4xl mx-auto text-center px-6">
//             <h3 className="text-3xl font-extrabold text-gray-900 mb-4">Get Prepared Today</h3>
//             <p className="text-gray-900/90 mb-6">Free for schools • Request a demo • Start a virtual drill in minutes.</p>
//             <div className="flex justify-center gap-4">
//               <a className="px-6 py-3 rounded-full bg-gray-900 text-drYellow font-semibold" href="#download">Download for Free</a>
//               <a className="px-6 py-3 rounded-full bg-transparent border border-gray-900 text-gray-900 font-semibold" href="#contact">Request Demo</a>
//             </div>
//           </div>
//         </section> */}

//                     <section id="cta" className="relative min-h-screen section-snap cta-section">
//                         <motion.div
//                             className="max-w-4xl mx-auto text-center px-6"
//                             initial={{ opacity: 0, scale: 0.95 }}
//                             whileInView={{ opacity: 1, scale: 1 }}
//                             viewport={{ once: true, amount: 0.3 }}
//                             transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//                         >
//                             <h3 className="cta-title">
//                                 Your Preparedness Journey Starts Now
//                             </h3>
//                             <p className="cta-subtitle">
//                                 Free for schools and educators. Request a demo or download today and start a virtual drill in minutes.
//                             </p>
//                             <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-12">
//                                 <a className="cta-button primary" href="#download">Download for Free</a>
//                                 <a className="cta-button secondary" href="#contact">Request a Demo</a>
//                             </div>
//                         </motion.div>
//                     </section>
//                 </main>
//             </>
//         )
//     }
//     { stage === 'drillSelect' && <DrillSelection onSelect={handleDrillSelect} /> }

//     {/* This will be for the actual game screen later */ }
//     { stage === 'scenario' && <div>Selected Drill: {selectedDrill.name}</div> }

//     </div >
//   );
// }






// import React, { useState } from 'react';
// import Navbar from './components/Navbar';
// import Hero from './components/Hero';
// import Feature from './components/Feature';
// import Trailer from './components/Trailer';
// import Testimonials from './components/Testimonials';
// import Updates from './components/Updates';
// import { motion } from "framer-motion";
// import DrillSelection from './components/DrillSelection';
// import Scenario from './components/Scenario';

// export default function App() {
//   const [stage, setStage] = useState('landing'); // landing / drillSelect / scenario
//   const [selectedDrill, setSelectedDrill] = useState(null);

//   // 1. Create a function to handle the state change
//   const handleStart = () => {
//     setStage('drillSelect');
//   };

//   const handleDrillSelect = (drill) => {
//     setSelectedDrill(drill);
//     setStage('scenario');
//     // We will build the 'scenario' stage next
//   };

//   const handleReturnToMenu = () => {
//     setStage('drillSelect');
//     setSelectedDrill(null);
//   };

//   return (
//     <div className="min-h-screen text-white">
//       {/* Conditionally render based on the stage */}
//       {stage === 'landing' && (
//         <>
//           {/* <Navbar /> */}
//           <Navbar onPlayNowClick={handleStart} />
//           <main className="relative">
//             <section className="h-screen relative section-snap">
//               <Hero onStartClick={handleStart} />
//             </section>

//             {/* // AFTER */}
//             <section id="features" className="relative min-h-screen py-20 section-snap">
//               {/* This div creates the frosted glass effect over our animated background */}
//               <div className="absolute inset-0 bg-black/50 backdrop-blur-lg"></div>

//               {/* The rest of your features content will go inside this relative div */}
//               <div className="relative max-w-7xl mx-auto px-6">
//                 <h2 className="text-center text-3xl md:text-4xl font-bold text-drYellow mb-12">Key Features</h2>

//                 <div className="grid gap-20">
//                   <Feature title="Interactive Modules" desc="Hands-on simulations for earthquakes, floods, and fires. Practice drills that mirror real procedures." icon="🌍" />
//                   <Feature title="Region-Specific Alerts" desc="Scenarios adapt to your region and weather. Context-aware drills increase relevance." icon="📡" flipped />
//                   <Feature title="Gamified Learning" desc="Points, badges, and missions keep students engaged while measuring learning outcomes." icon="🏆" />
//                   <Feature title="Emergency Communication Tools" desc="Simulate messaging, reunification, and coordination between students, teachers, and responders." icon="📱" flipped />
//                   <Feature title="Admin Dashboard" desc="Educators schedule drills, track performance and export readiness reports." icon="📊" />
//                 </div>
//               </div>
//             </section>

//             <section id="media" className="min-h-screen py-20 section-snap">
//               <Trailer />
//             </section>

//             <section id="testimonials" className="relative min-h-screen py-20 section-snap">
//               <div className="absolute inset-0 bg-black/60 backdrop-blur-lg"></div>
//               <div className="relative">
//                 {/* ... your Testimonials component will be here ... */}
//                 <Testimonials />
//               </div>
//             </section>

//             <section id="updates" className="relative min-h-screen py-20 section-snap">
//               <div className="absolute inset-0 bg-black/60 backdrop-blur-lg"></div>
//               <div className="relative">
//                 <Updates />
//               </div>
//             </section>

//             <section id="cta" className="relative min-h-screen section-snap cta-section">
//               <motion.div
//                 className="max-w-4xl mx-auto text-center px-6"
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true, amount: 0.3 }}
//                 transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//               >
//                 <h3 className="cta-title">
//                   Your Preparedness Journey Starts Now
//                 </h3>
//                 <p className="cta-subtitle">
//                   Free for schools and educators. Request a demo or download today and start a virtual drill in minutes.
//                 </p>
//                 <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-12">
//                   <a className="cta-button primary" href="#download">Download for Free</a>
//                   <a className="cta-button secondary" href="#contact">Request a Demo</a>
//                 </div>
//               </motion.div>
//             </section>
//           </main>
//         </>
//       )}

//       {stage === 'drillSelect' && <DrillSelection onSelect={handleDrillSelect} />}

//       {/* This will be for the actual game screen later */}
//       {/* {stage === 'scenario' && <div>Selected Drill: {selectedDrill?.name}</div>} */}
//       {stage === 'scenario' && selectedDrill && (
//         <Scenario drill={selectedDrill} onExit={handleReturnToMenu} />
//       )}
//     </div>
//   );
// }




// /src/App.jsx

import React, {Suspense} from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import DrillSelection from './components/DrillSelection';
// import Scenario from './components/Scenario';

import Loading from './components/Loading'; // 2. Import your Loading component

// 3. Lazy load the Scenario component
const Scenario = React.lazy(() => import('./components/Scenario'));


export default function App() {
  return (
    <div className="min-h-screen text-white">
      <Routes>
        {/* Route for the homepage */}
        <Route path="/" element={<LandingPage />} />

        {/* Route for the drill selection screen */}
        <Route path="/select" element={<DrillSelection />} />

        {/* Route for the dynamic game scenario screen */}
        {/* <Route path="/scenario/:drillId" element={<Scenario />} /> */}
        {/* 4. Wrap the Scenario route with Suspense */}
        <Route 
          path="/scenario/:drillId" 
          element={
            <Suspense fallback={<Loading />}>
              <Scenario />
            </Suspense>
          } 
        />

        <Route path="*" element={
    <div className="w-full h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
    </div>
  } />
      </Routes>
    </div>
  );
}