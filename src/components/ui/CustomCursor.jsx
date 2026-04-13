import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useMotionValue(-100);
  const trailY = useMotionValue(-100);
  const isHoveringRef = useRef(false);

  const springConfig = { damping: 28, stiffness: 300, mass: 0.5 };
  const trailSpringConfig = { damping: 40, stiffness: 150, mass: 0.8 };

  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);
  const trailSmoothX = useSpring(trailX, trailSpringConfig);
  const trailSmoothY = useSpring(trailY, trailSpringConfig);

  const scale = useMotionValue(1);
  const smoothScale = useSpring(scale, { damping: 20, stiffness: 300 });

  useEffect(() => {
    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
    };

    const handleEnter = (e) => {
      const tag = e.target.tagName;
      const isInteractive =
        tag === 'BUTTON' ||
        tag === 'A' ||
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        e.target.closest('[data-cursor="grow"]');
      if (isInteractive) {
        scale.set(2.2);
        isHoveringRef.current = true;
      }
    };

    const handleLeave = () => {
      scale.set(1);
      isHoveringRef.current = false;
    };

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleEnter);
    document.addEventListener('mouseout', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleEnter);
      document.removeEventListener('mouseout', handleLeave);
    };
  }, [cursorX, cursorY, trailX, trailY, scale]);

  // Hide on mobile/touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Trail (larger, blurred glow) */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: trailSmoothX,
          y: trailSmoothY,
          translateX: '-50%',
          translateY: '-50%',
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)',
          filter: 'blur(8px)',
          pointerEvents: 'none',
          zIndex: 9998,
          mixBlendMode: 'screen',
        }}
      />

      {/* Main dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          scale: smoothScale,
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.9)',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}
