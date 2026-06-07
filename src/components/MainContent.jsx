import React from 'react';
import { motion } from 'framer-motion';
import Hero from './Hero';
import HeadShot from './HeadShot';
import Contact from './Contact';
import Projects from './Projects';
import SocialLinks from './SocialLinks';
import Skills from './Skills';
import Header from './Header';

const spring = (delay, origin) => ({
  variants: {
    hidden: { opacity: 0, scale: 0.05 },
    visible: { opacity: 1, scale: 1 },
  },
  initial: 'hidden',
  animate: 'visible',
  transition: {
    type: 'spring',
    stiffness: 160,
    damping: 20,
    delay,
  },
  style: { transformOrigin: origin, borderRadius: 16 },
  whileHover: {
    boxShadow: '0 0 0 1px rgba(52,211,153,0.25), 0 0 30px rgba(52,211,153,0.12)',
    transition: { duration: 0.25 },
  },
});


const MainContent = () => {
  return (
    <div className="grid h-screen max-h-[80rem] min-h-[52rem] grid-cols-12 grid-rows-10 gap-3 p-5 max-lg:h-auto max-lg:max-h-none max-lg:py-6">

      <motion.div
        {...spring(0.15, '68% 200%')}
        className="col-span-full row-span-1"
      >
        <Header />
      </motion.div>

      {/* Left 8-col subgrid */}
      <div className="col-span-8 row-span-9 grid grid-cols-subgrid grid-rows-subgrid max-lg:col-span-full max-lg:gap-3">

        <motion.div
          {...spring(0.20, '100% 50%')}
          className="col-span-5 row-span-5 max-lg:col-span-8 max-md:col-span-full"
        >
          <Hero />
        </motion.div>

        {/* HeadShot — layoutId morph from intro handles its entrance */}
        <div className="col-span-3 row-span-5 max-lg:col-span-4 max-md:col-span-full">
          <HeadShot />
        </div>

        <motion.div
          {...spring(0.28, '100% 0%')}
          className="col-span-4 row-span-4 max-lg:col-span-6 max-lg:min-h-[18rem] max-md:col-span-full"
        >
          <Skills />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, scale: 0.05 }, visible: { opacity: 1, scale: 1 } }}
          initial="hidden"
          animate="visible"
          transition={{ type: 'spring', stiffness: 160, damping: 20, delay: 0.32 }}
          style={{ transformOrigin: '20% 0%' }}
          className="col-span-4 row-span-4 max-lg:col-span-6 max-lg:min-h-[18rem] max-md:col-span-full"
        >
          <Contact />
        </motion.div>
      </div>

      {/* Right 4-col subgrid */}
      <div className="col-span-4 row-span-9 grid grid-cols-subgrid grid-rows-subgrid max-lg:col-span-full max-lg:gap-3">

        <motion.div
          {...spring(0.24, '0% 20%')}
          className="col-span-4 row-span-8 max-lg:col-span-full"
        >
          <Projects />
        </motion.div>

        <motion.div
          {...spring(0.36, '0% 0%')}
          className="col-span-4 row-span-1 max-lg:col-span-full max-lg:min-h-[5rem]"
        >
          <SocialLinks />
        </motion.div>
      </div>

    </div>
  );
};

export default MainContent;
