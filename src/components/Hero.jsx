import React from 'react';
import { motion } from 'framer-motion';
import flowerSvg from '../assets/flowericon.svg';

const Hero = () => {
  return (
    <div className="relative box bg-neutral-900 text-white h-full flex flex-col justify-between overflow-hidden">

      {/* Pulsing emerald glow accent */}
      <motion.div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-emerald-500/30 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Spinning flower */}
      <div className="ml-auto relative z-10 size-[7rem]">
        <motion.img
          src={flowerSvg}
          alt=""
          className="size-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Headline */}
      <h2 className="relative z-10 pb-1 font-heading text-[2.6rem] leading-tight">
        Engineer Learning{' '}
        <span className="italic font-light text-emerald-400">Everything</span>
      </h2>
    </div>
  );
};

export default Hero;
