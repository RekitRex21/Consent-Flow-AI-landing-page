import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="w-full pt-16 pb-12 md:pt-24 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-center">
      
      {/* Badge */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <span className="inline-block bg-volt border border-black px-3 py-1 font-mono text-xs font-bold tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          V1.0 LIVE // IPFS INTEGRATED
        </span>
      </motion.div>

      {/* Headline */}
      <div className="flex flex-col leading-[0.85] tracking-tighter mb-10 select-none">
        <motion.h1 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[14vw] md:text-[8rem] lg:text-[10rem] font-black text-black uppercase"
        >
          DATA NEEDS
        </motion.h1>
        <motion.h1 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[14vw] md:text-[8rem] lg:text-[10rem] font-black text-outline uppercase"
        >
          CONSENT.
        </motion.h1>
      </div>

      {/* Subheadline */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="max-w-2xl text-lg md:text-xl font-medium leading-relaxed"
      >
        The first production-ready platform for ethical AI data licensing. 
        Monetize your content or access compliant datasets via secure, 
        blockchain-verified contracts.
      </motion.p>

    </section>
  );
};

export default Hero;