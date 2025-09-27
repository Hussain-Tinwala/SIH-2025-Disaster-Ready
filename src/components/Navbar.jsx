import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css'; // We'll add some specific styles here

export default function Navbar({ onPlayNowClick }) {
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      // Set state to true if user has scrolled more than 50px, else false
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function to remove the event listener
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Framer Motion variants for staggered animation
  const navContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const navItemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        isScrolled ? 'navbar-scrolled' : 'navbar-top'
      }`}
    >
      <motion.div
        className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
        variants={navContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={navItemVariants} className="flex items-center gap-4">
          <a href="#" className="logo-container">
            DR
          </a>
          <nav className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="#features" className="nav-link">Features</a>
            <a href="#media" className="nav-link">Media</a>
            <a href="#testimonials" className="nav-link">Educators</a>
            <a href="#updates" className="nav-link">Updates</a>
          </nav>
        </motion.div>

        <motion.div variants={navItemVariants} className="flex items-center gap-3">
          <a href="#download" className="nav-button secondary hidden sm:inline">Download</a>
          {/* <a href="#play" className="nav-button primary">Play Now</a> */}
          {/* 2. Change <a> to <button> and add the onClick handler */}
          <button onClick={onPlayNowClick} className="nav-button primary">Play Now</button>
        </motion.div>
      </motion.div>
    </header>
  );
}