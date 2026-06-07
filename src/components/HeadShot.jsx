import React from 'react';
import { motion } from 'framer-motion';
import portfolio from '../assets/Portfolio.jpeg';

const HeadShot = () => {
  return (
    <motion.div
      layoutId="headshot-morph"
      className="h-full w-full bg-neutral-200"
      style={{ borderRadius: 16, overflow: 'hidden' }}
      whileHover={{
        boxShadow: '0 0 0 1px rgba(52,211,153,0.25), 0 0 30px rgba(52,211,153,0.12)',
      }}
      transition={{
        layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        boxShadow: { duration: 0.25 },
      }}
    >
      <img
        alt="Aryan Jain"
        fetchpriority="high"
        decoding="async"
        src={portfolio}
        className="h-full w-full object-cover object-top"
      />
    </motion.div>
  );
};

export default HeadShot;
