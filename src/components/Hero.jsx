import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Download, MessageCircle, Star } from 'lucide-react';
import profileImg from '../assets/profile.png';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const focusAreas = [
  'Building scalable full-stack applications',
  'Improving backend systems using Spring Boot',
  'Exploring system design and performance optimization',
  'Learning DevOps fundamentals and deployment workflows',
];

const techSkills = [
  'React', 'Spring Boot', 'Java', 'Node.js',
  'MongoDB', 'REST APIs', 'MySQL',
  'Docker', 'Git / GitHub', 'C++',
];

/* ─── Subtle background grain ─── */
function useGrainCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animFrame;
    let lastTime = 0;
    const fps = 8;
    
    const resize = () => {
      canvas.width = canvas.offsetWidth / 2;
      canvas.height = canvas.offsetHeight / 2;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawGrain = (time) => {
      animFrame = requestAnimationFrame(drawGrain);
      if (time - lastTime < 1000 / fps) return;
      lastTime = time;

      const { width, height } = canvas;
      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;
      
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = 40; // low alpha
      }
      ctx.putImageData(imageData, 0, 0);
    };

    animFrame = requestAnimationFrame(drawGrain);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef]);
}

export default function Hero() {
  const grainRef = useRef(null);
  useGrainCanvas(grainRef);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      // minHeight 100vh guarantees it spans the full viewport initially
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        overflow: 'hidden',
        paddingTop: '80px',
        paddingBottom: '60px'
      }}
    >
      {/* Background layer: Subtle CSS Grid */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          opacity: 0.3,
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 10%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 10%, transparent 70%)',
          zIndex: 1, pointerEvents: 'none'
        }}
      />
      
      {/* Background layer: Floating Ambient Orb */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 20, -10, 0], y: [0, -15, 10, 0], scale: [1, 1.05, 0.95, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '5%', right: '5%', width: '40vw', height: '40vw',
          borderRadius: '50%', background: 'var(--accent-glow)',
          filter: 'blur(80px)', zIndex: 1, pointerEvents: 'none'
        }}
      />

      {/* Background layer: Film Grain */}
      <canvas
        ref={grainRef}
        aria-hidden
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          opacity: 0.15, zIndex: 2, pointerEvents: 'none', mixBlendMode: 'overlay', imageRendering: 'pixelated'
        }}
      />

      {/* Main Content Component containing BOTH Hero & About */}
      <div className="section-container" style={{ width: '100%', position: 'relative', zIndex: 10 }}>
        
        {/* -- Hero Top Section: Name & Photo -- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
            gap: '40px', flexWrap: 'wrap', marginBottom: '40px',
          }}
        >
          {/* Left Text */}
          <div style={{ flex: 1, minWidth: '300px' }}>
            <motion.h1 variants={itemVariants} style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', fontWeight: 800, marginBottom: '12px', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
              Hi, I'm Siddharth 👋
            </motion.h1>
            <motion.p variants={itemVariants} style={{ marginBottom: '24px', fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Full-Stack Engineer building real-time systems, backend architecture, and intelligent GenAI-powered production-grade web applications.
            </motion.p>
            <motion.div variants={itemVariants} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <motion.a href="/Siddharth-Tiwari.pdf" download whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 24px', fontSize: '0.9rem', fontWeight: 600,
                borderRadius: '100px', border: 'none', cursor: 'pointer', background: 'var(--text-primary)', color: 'var(--bg-primary)',
              }}>
                <Download size={16} /> Download Resume
              </motion.a>
              <motion.button onClick={() => scrollTo('contact')} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 24px', fontSize: '0.9rem', fontWeight: 600,
                borderRadius: '100px', border: '1px solid var(--border-bright)', cursor: 'pointer', background: 'var(--bg-card)', color: 'var(--text-primary)', boxShadow: 'var(--shadow-sm)'
              }}>
                <MessageCircle size={16} /> Chat with me
              </motion.button>
            </motion.div>
          </div>
          
          {/* Right Profile Image */}
          <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <img src={profileImg} alt="Siddharth Tiwari" style={{
              width: '140px', height: '140px', borderRadius: '50%', objectFit: 'cover',
              border: '3px solid var(--border-bright)', boxShadow: 'var(--shadow-md)', transition: 'all 0.3s'
            }} />
          </motion.div>
        </motion.div>

        {/* -- Divider -- */}
        <div style={{ height: '1px', background: 'var(--border)', marginBottom: '36px' }} />

        {/* -- Embedded About Section -- */}
        <motion.div
           variants={containerVariants} initial="hidden" animate="visible"
           style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '40px', alignItems: 'start' }}
           className="about-grid"
        >
          {/* Left Box: About Text & Skills */}
          <div>
            <motion.h3 variants={itemVariants} style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
              About
            </motion.h3>
            <motion.p variants={itemVariants} style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Get to know me better
            </motion.p>
            <motion.p variants={itemVariants} style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
              I am a Full-Stack Engineer passionate about building secure and scalable web applications. My expertise spans clean frontend interfaces and robust backend architectures using Spring Boot and REST APIs.
            </motion.p>
            <motion.p variants={itemVariants} style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Beyond coding, I'm deeply interested in system design, performance optimization, and expanding my knowledge of DevOps and Linux environments to deploy full end-to-end solutions.
            </motion.p>
            
            {/* Tech Skills */}
            <motion.div variants={itemVariants} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '28px' }}>
              {techSkills.map((skill) => (
                <span key={skill} style={{
                  padding: '6px 14px', borderRadius: '8px', border: '1px solid var(--border)',
                  fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-primary)',
                  background: 'var(--bg-card)', transition: 'all 0.2s',
                }}>
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Box: To Do Card */}
          <motion.div variants={itemVariants}>
            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '16px',
              padding: '24px', boxShadow: 'var(--shadow-card)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <Star size={18} style={{ color: 'var(--text-primary)' }} />
                <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>Focus Areas</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {focusAreas.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text-muted)', marginTop: '6px', flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
