// /src/components/LandingPage.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import all the components that make up the landing page
import Navbar from './Navbar';
import Hero from './Hero';
import Feature from './Feature';
import Trailer from './Trailer';
import Testimonials from './Testimonials';
import Updates from './Updates';
import { motion } from "framer-motion";

export default function LandingPage() {
  // 1. Get the navigate function from the router
  const navigate = useNavigate();

  // 2. Create the function to handle navigation
  const handleStart = () => {
    navigate('/select');
  };

  // 3. All the JSX for the landing page is moved here
  return (
    <>
      <Navbar onPlayNowClick={handleStart} />
      <main className="relative">
        <section className="h-screen relative section-snap">
          <Hero onStartClick={handleStart} />
        </section>

        <section id="features" className="relative min-h-screen py-20 section-snap">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-lg"></div>
          <div className="relative max-w-7xl mx-auto px-6">
            <h2 className="text-center text-3xl md:text-4xl font-bold text-drYellow mb-12">Key Features</h2>
            <div className="grid gap-20">
              <Feature title="Interactive Modules" desc="Hands-on simulations for earthquakes, floods, and fires. Practice drills that mirror real procedures." icon="🌍" />
              <Feature title="Region-Specific Alerts" desc="Scenarios adapt to your region and weather. Context-aware drills increase relevance." icon="📡" flipped />
              <Feature title="Gamified Learning" desc="Points, badges, and missions keep students engaged while measuring learning outcomes." icon="🏆" />
              <Feature title="Emergency Communication Tools" desc="Simulate messaging, reunification, and coordination between students, teachers, and responders." icon="📱" flipped />
              <Feature title="Admin Dashboard" desc="Educators schedule drills, track performance and export readiness reports." icon="📊" />
            </div>
          </div>
        </section>

        <section id="media" className="min-h-screen py-20 section-snap">
          <Trailer />
        </section>

        <section id="testimonials" className="relative min-h-screen py-20 section-snap">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-lg"></div>
          <div className="relative">
            <Testimonials />
          </div>
        </section>

        <section id="updates" className="relative min-h-screen py-20 section-snap">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-lg"></div>
          <div className="relative">
            <Updates />
          </div>
        </section>

        <section id="cta" className="relative min-h-screen section-snap cta-section">
          <motion.div
            className="max-w-4xl mx-auto text-center px-6"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="cta-title">
              Your Preparedness Journey Starts Now
            </h3>
            <p className="cta-subtitle">
              Free for schools and educators. Request a demo or download today and start a virtual drill in minutes.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-12">
              <a className="cta-button primary" href="#download">Download for Free</a>
              <a className="cta-button secondary" href="#contact">Request a Demo</a>
            </div>
          </motion.div>
        </section>
      </main>
    </>
  );
}