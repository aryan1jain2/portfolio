import React, { useState, useEffect } from 'react';
import { LayoutGroup, motion, AnimatePresence } from 'framer-motion';
import MainContent from './components/MainContent';
import CursorGlow from './components/CursorGlow';
import portfolio from './assets/Portfolio.jpeg';

const Blob = ({ style, animate, duration }) => (
  <motion.div
    className="absolute rounded-full blur-3xl pointer-events-none"
    style={style}
    animate={animate}
    transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
  />
);

function App() {
  const [introOver, setIntroOver] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIntroOver(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <LayoutGroup>
      <div
        className="relative min-h-screen overflow-hidden"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(16,185,129,0.10) 0%, transparent 50%), #0a0a0a' }}
      >

        {/* Floating gradient blobs */}
        <Blob
          style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(52,211,153,0.25) 0%, transparent 70%)', top: '-12%', left: '-8%' }}
          animate={{ x: [0, 70, -30, 0], y: [0, -60, 45, 0] }}
          duration={20}
        />
        <Blob
          style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(16,185,129,0.20) 0%, transparent 70%)', bottom: '-8%', right: '-6%' }}
          animate={{ x: [0, -55, 35, 0], y: [0, 50, -65, 0] }}
          duration={26}
        />
        <Blob
          style={{ width: 360, height: 360, background: 'radial-gradient(circle, rgba(110,231,183,0.18) 0%, transparent 70%)', top: '38%', left: '42%' }}
          animate={{ x: [0, 80, -45, 0], y: [0, -35, 75, 0] }}
          duration={32}
        />

        {/* Intro overlay — name + loading bar */}
        <AnimatePresence>
          {!introOver && (
            <motion.div
              key="intro-bg"
              className="fixed inset-0 z-[198] flex flex-col items-center justify-center pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(16,185,129,0.10) 0%, transparent 50%), #0a0a0a' }}
              exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
            >
              <div style={{ height: 230 }} />

              <motion.p
                className="text-xs uppercase tracking-[0.35em] text-neutral-500 font-light"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                Aryan Jain
              </motion.p>

              <motion.div
                className="absolute bottom-8 h-px bg-neutral-700 rounded-full overflow-hidden"
                style={{ width: 120 }}
              >
                <motion.div
                  className="h-full bg-emerald-400 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.1, ease: 'linear' }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cursor-following glow */}
        <CursorGlow />

        {/* Intro headshot — centered via flex, morphs to grid via layoutId */}
        <AnimatePresence>
          {!introOver && (
            <motion.div
              key="intro-headshot-wrapper"
              className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none"
              exit={{ opacity: 0, transition: { duration: 0.4 } }}
            >
              <motion.div
                layoutId="headshot-morph"
                style={{ width: 300, height: 390, borderRadius: 20, overflow: 'hidden' }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={portfolio}
                  alt="Aryan Jain"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main grid — mounts after intro so headshot morphs to grid position, then cards stagger in */}
        {introOver && (
          <div className="relative z-10">
            <MainContent />
          </div>
        )}

      </div>
    </LayoutGroup>
  );
}

export default App;
