import { motion } from 'framer-motion';
import { GraduationCap, Award, Trophy } from 'lucide-react';
import { timelineEntries } from '../data/timeline';

const typeIcons = {
  education: GraduationCap,
  certification: Award,
  achievement: Trophy,
};

const typeColors = {
  education: '#6366f1',
  certification: '#22c55e',
  achievement: '#f59e0b',
};

export default function Timeline() {
  return (
    <section id="timeline" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Journey</p>
          <h2 className="section-title">Timeline.</h2>
          <p className="section-subtitle" style={{ marginBottom: '56px' }}>
            Education, certifications, and milestones along the way.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          {/* Center line */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'var(--border)',
          }} />

          {timelineEntries.map((entry, i) => {
            const Icon = typeIcons[entry.type] || Award;
            const color = typeColors[entry.type] || '#888';

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  position: 'relative',
                  paddingLeft: '60px',
                  paddingBottom: i === timelineEntries.length - 1 ? 0 : '32px',
                }}
              >
                {/* Node */}
                <div style={{
                  position: 'absolute',
                  left: '10px',
                  top: '4px',
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: `2px solid ${color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1,
                }}>
                  <Icon size={10} style={{ color }} />
                </div>

                {/* Content */}
                <div className="clean-card" style={{ padding: '22px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '8px',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {entry.title}
                    </h3>
                    <span style={{
                      padding: '2px 10px',
                      borderRadius: '100px',
                      background: `${color}18`,
                      color,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}>
                      {entry.year}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px' }}>
                    {entry.description}
                  </p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {entry.tags.map(tag => (
                      <span key={tag} style={{
                        padding: '3px 10px',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                        background: 'var(--bg-secondary)',
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
