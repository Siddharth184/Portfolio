import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { GitHubIcon as Github, LinkedInIcon as Linkedin } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: 'https://github.com/Siddharth184', label: 'GitHub' },
    { icon: Linkedin, url: 'https://www.linkedin.com/in/siddharth-tiwari-3b012a2b4/', label: 'LinkedIn' },
    { icon: Mail, url: 'mailto:siddharthtiwari@email.com', label: 'Email' },
  ];

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '40px 24px',
      background: 'var(--bg-primary)',
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
      }}>
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            © {year} Siddharth Tiwari. All rights reserved.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          {socialLinks.map(link => (
            <motion.a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                transition: 'all 0.2s ease',
                background: 'var(--bg-card)',
              }}
              aria-label={link.label}
            >
              <link.icon size={16} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
