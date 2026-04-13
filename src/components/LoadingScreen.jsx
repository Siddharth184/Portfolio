import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = [
  '.Hello',
  '.नमस्ते',
  '.வணக்கம்',
  '.Bonjour',
  '.Hola',
  '.Ciao'
];

const WORD_DURATION = 220; // fast and smooth
const TOTAL_DURATION = greetings.length * WORD_DURATION;

export default function LoadingScreen({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const timer = setTimeout(() => setIndex(i => i + 1), WORD_DURATION);
      return () => clearTimeout(timer);
    } else {
      const exitTimer = setTimeout(() => onComplete?.(), WORD_DURATION);
      return () => clearTimeout(exitTimer);
    }
  }, [index]);

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#0a0a0a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >

      {/* Grain */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
        opacity: 0.3,
        pointerEvents: 'none',
      }} />

      {/* Text (STATIC CENTER) */}
      <div style={{
        position: 'relative',
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>

        <AnimatePresence>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 400,
              color: '#f5f5f5',
              letterSpacing: '-0.02em',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {greetings[index]}
          </motion.span>
        </AnimatePresence>

      </div>

    </motion.div>
  );
}