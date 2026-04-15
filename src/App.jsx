import React, { useState, useEffect } from 'react';
import HomePage from './HomePage';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <motion.div 
      className="loading-screen"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="loading-content">
        <motion.div 
          className="loading-logo"
          initial={{ opacity: 0, letterSpacing: '20px' }}
          animate={{ opacity: 1, letterSpacing: '8px' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          NAREN<span>VEDA</span>
        </motion.div>
        
        <div className="loading-progress-container">
          <motion.div 
            className="loading-progress-bar"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />
        </div>
        
        <motion.p 
          className="loading-tagline"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          PREMIUM CINEMATIC PHOTOGRAPHY
        </motion.p>
      </div>
    </motion.div>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // 2.5 seconds duration
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>
      {!isLoading && <HomePage />}
    </>
  );
}

export default App;