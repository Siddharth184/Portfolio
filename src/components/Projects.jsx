import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Layers, Zap, CreditCard, Bot, MessageSquare, Database, ExternalLink, X } from 'lucide-react';
import { projects } from '../data/projects';

const featureIcons = {
  0: [Layers, CreditCard, Database, Zap],
  1: [Bot, MessageSquare, Database, Zap],
};

function ProjectCard({ project, index, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layoutId={`project-card-${project.id}`}
      onClick={() => onClick(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="clean-card"
      style={{ cursor: 'pointer', overflow: 'hidden' }}
    >
      {/* Index number */}
      <div style={{
        position: 'absolute', top: 20, right: 24,
        fontSize: '0.72rem', color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)', letterSpacing: '0.1em',
        fontWeight: 500,
      }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Status dot */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
        <div style={{
          width: 7, height: 7, borderRadius: '50%',
          background: 'var(--green)', animation: 'dotPulse 2s infinite',
        }} />
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Live Project
        </span>
      </div>

      <h3 style={{
        fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)',
        marginBottom: 8, letterSpacing: '-0.03em',
      }}>
        {project.title}
      </h3>

      <p style={{
        fontSize: '0.9rem', color: 'var(--text-secondary)',
        lineHeight: 1.7, marginBottom: 20,
      }}>
        {project.tagline}
      </p>

      {/* Tech stack */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
        {project.tech.slice(0, 5).map((t) => (
          <span key={t} style={{
            padding: '4px 12px', borderRadius: '8px',
            border: '1px solid var(--border)',
            fontSize: '0.72rem', color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)', fontWeight: 500,
            background: 'var(--bg-secondary)',
          }}>
            {t}
          </span>
        ))}
        {project.tech.length > 5 && (
          <span style={{
            padding: '4px 12px', borderRadius: '8px',
            border: '1px solid var(--border)',
            fontSize: '0.72rem', color: 'var(--text-muted)',
          }}>
            +{project.tech.length - 5}
          </span>
        )}
      </div>

      {/* CTA */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        fontSize: '0.85rem',
        color: hovered ? 'var(--text-primary)' : 'var(--text-secondary)',
        fontWeight: 600, transition: 'color 0.3s ease',
      }}>
        <span>View Details</span>
        <motion.span animate={{ x: hovered ? 4 : 0 }} transition={{ duration: 0.2 }}>
          <ArrowRight size={14} />
        </motion.span>
      </div>
    </motion.div>
  );
}

// Expanded detail view
function ProjectDetail({ project, projectIndex, onClose }) {
  const tabs = ['overview', 'problem', 'architecture', 'features'];
  const [activeTab, setActiveTab] = useState('overview');
  const icons = featureIcons[projectIndex] || featureIcons[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 500,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
        overflowY: 'auto',
      }}
    >
      <motion.div
        layoutId={`project-card-${project.id}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--bg-primary)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          width: '100%',
          maxWidth: 820,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '36px 36px 0',
          borderBottom: '1px solid var(--border)',
          paddingBottom: 28,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <div className="status-online">LIVE</div>
              </div>
              <h2 style={{
                fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800,
                letterSpacing: '-0.04em', marginBottom: 8,
              }}>
                {project.title}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
                {project.tagline}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              style={{
                background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                borderRadius: '50%', width: 40, height: 40,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--text-secondary)', flexShrink: 0,
              }}
            >
              <X size={16} />
            </motion.button>
          </div>

          {/* Tech pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 20 }}>
            {project.tech.map((t) => (
              <span key={t} style={{
                padding: '5px 14px', borderRadius: '8px',
                border: '1px solid var(--border)',
                fontSize: '0.75rem', color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)', fontWeight: 500,
                background: 'var(--bg-secondary)',
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Tab nav */}
        <div style={{
          display: 'flex', gap: 2, padding: '16px 36px 0',
          borderBottom: '1px solid var(--border)',
        }}>
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '10px 20px', border: 'none',
                background: 'transparent',
                color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)',
                fontSize: '0.85rem', fontWeight: activeTab === tab ? 600 : 400,
                cursor: 'pointer', fontFamily: 'var(--font-sans)', textTransform: 'capitalize',
                borderBottom: activeTab === tab ? '2px solid var(--text-primary)' : '2px solid transparent',
                marginBottom: -1, transition: 'all 0.2s ease',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            style={{ padding: '28px 36px 36px' }}
          >
            {activeTab === 'overview' && (
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.85 }}>
                {project.description}
              </p>
            )}

            {activeTab === 'problem' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28 }}>
                {[{ label: 'The Problem', text: project.problem }, { label: 'The Solution', text: project.solution }].map(({ label, text }) => (
                  <div key={label}>
                    <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)', marginBottom: 12, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{label}</p>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>{text}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'architecture' && (
              <div style={{ display: 'grid', gap: 10 }}>
                {project.architecture.map((item, i) => {
                  const Icon = icons[i % icons.length];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 16,
                        padding: '14px 18px',
                        background: 'var(--bg-secondary)',
                        borderRadius: 12,
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: 'var(--accent-dim)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      }}>
                        <Icon size={14} style={{ color: 'var(--text-primary)' }} />
                      </div>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item}</span>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {activeTab === 'features' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
                {project.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '14px 16px',
                      background: 'var(--bg-secondary)',
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                    }}
                  >
                    <ArrowRight size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{feature}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const selectedIndex = projects.findIndex(p => p.id === selectedProject?.id);

  return (
    <>
      <section id="projects" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-container">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: 56 }}
          >
            <p className="section-label">Projects</p>
            <h2 className="section-title">Check out my latest work.</h2>
            <p className="section-subtitle">
              I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 24,
          }}>
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={setSelectedProject}
              />
            ))}
          </div>

          {/* Footer hint */}
          {/* <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            style={{
              textAlign: 'center', marginTop: 40,
              fontSize: '0.8rem', color: 'var(--text-muted)',
              fontFamily: 'var(--font-mono)', letterSpacing: '0.08em',
            }}
          >
            Click any card to explore →
          </motion.p> */}
        </div>
      </section>

      {/* Expanded detail overlay */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            projectIndex={selectedIndex}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
