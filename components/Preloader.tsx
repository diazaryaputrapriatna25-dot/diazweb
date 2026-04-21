
import React from 'react';
import { motion } from 'motion/react';

const Preloader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950">
      <div className="relative flex items-center justify-center">
        {/* Outer Glow */}
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute h-32 w-32 rounded-full bg-purple-600/20"
        ></motion.div>
        
        {/* Logo/Icon */}
        <motion.div 
          animate={{ scale: [0.9, 1, 0.9], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-24 w-24"
        >
           <svg viewBox="0 0 24 24" fill="none" className="h-full w-full text-purple-500" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-3xl font-bold tracking-widest text-white font-gaming"
      >
        YAZZ<span className="text-purple-500">STORE</span>
      </motion.h1>
      
      <motion.p 
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-2 text-sm text-slate-400"
      >
        Loading your legendary experience...
      </motion.p>
      
      {/* Loading Bar */}
      <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-slate-800">
        <motion.div 
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-full w-full bg-purple-600"
        ></motion.div>
      </div>
    </div>
  );
};

export default Preloader;
