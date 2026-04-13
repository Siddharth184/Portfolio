import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';

const educationData = [
  {
    degree: 'Bachelor of Engineering in Computer Science & Engineering',
    institution: 'Chandigarh University, Chandigarh',
    duration: '2022 – 2026',
    score: '7.3 CGPA',
    type: 'university',
  },
  {
    degree: 'Senior Secondary (BSEB)',
    institution: 'P.C College, Buxar',
    duration: '2021',
    score: '72%',
    type: 'school',
  },
  {
    degree: 'Secondary (CBSE)',
    institution: 'D.A.V Public School, Buxar',
    duration: '2019',
    score: '71%',
    type: 'school',
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Academics</p>
          <h2 className="section-title">Education.</h2>
          <p className="section-subtitle" style={{ marginBottom: '48px' }}>
            My academic background and qualifications.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px', margin: '0 auto' }}>
          {educationData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="clean-card"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '20px',
                cursor: 'default',
              }}
            >
              {/* Icon */}
              <div style={{
                width: 48,
                height: 48,
                borderRadius: '14px',
                background: 'var(--accent-dim)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <GraduationCap size={22} style={{ color: 'var(--text-primary)' }} />
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '6px',
                  lineHeight: 1.4,
                }}>
                  {item.degree}
                </h3>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '10px',
                  flexWrap: 'wrap',
                }}>
                  <MapPin size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {item.institution}
                  </span>
                </div>

                {/* Meta pills */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '3px 12px',
                    borderRadius: '100px',
                    background: 'var(--accent-dim)',
                    border: '1px solid var(--border)',
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    color: 'var(--text-secondary)',
                  }}>
                    <Calendar size={11} />
                    {item.duration}
                  </span>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '3px 12px',
                    borderRadius: '100px',
                    background: '#22c55e14',
                    border: '1px solid #22c55e30',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: '#22c55e',
                  }}>
                    <Award size={11} />
                    {item.score}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
