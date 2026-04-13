import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { GitHubIcon as Github, LinkedInIcon as Linkedin } from './Icons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      // Connect directly to the user's native mail client
      const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
      window.location.href = `mailto:siddharthtiwari184@gmail.com?subject=${subject}&body=${body}`;
      
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
    setSending(false);
    setTimeout(() => setStatus(null), 5000);
  };

  const socialLinks = [
    { icon: Github, label: 'GitHub', url: 'https://github.com/Siddharth184' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/siddharth-tiwari-3b012a2b4/' },
    { icon: Mail, label: 'Email', url: 'mailto:siddharthtiwari@email.com' },
  ];

  return (
    <section id="contact" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let's work together.</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Have a project in mind, or want to discuss opportunities? Drop me a message.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          maxWidth: '900px',
          margin: '0 auto',
        }}>
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <input
              type="text"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              required
              className="input-field"
            />
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="Your email"
              required
              className="input-field"
            />
            <textarea
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              placeholder="Your message..."
              required
              className="input-field"
              style={{ minHeight: '140px' }}
            />
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {sending ? 'Sending...' : <><Send size={16} /> Send Message</>}
            </motion.button>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  color: 'var(--green)', fontSize: '0.85rem',
                }}
              >
                <CheckCircle size={16} /> Message sent successfully!
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  color: 'var(--red)', fontSize: '0.85rem',
                }}
              >
                <AlertCircle size={16} /> Failed to send. Please try again.
              </motion.div>
            )}
          </motion.form>

          {/* Info side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
          >
            {/* Social links */}
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
                Connect
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {socialLinks.map(link => (
                  <motion.a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      transition: 'all 0.2s ease',
                      background: 'var(--bg-card)',
                    }}
                  >
                    <link.icon size={18} />
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Resume download */}
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
                Resume
              </h3>
              <motion.a
                href="/Siddharth-Tiwari.pdf"
                download
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
                style={{ display: 'inline-flex' }}
              >
                <Download size={16} /> Download PDF
              </motion.a>
            </div>

            {/* Quick info */}
            <div style={{
              padding: '20px',
              background: 'var(--bg-secondary)',
              borderRadius: '16px',
              border: '1px solid var(--border)',
            }}>
              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                lineHeight: 1.7,
              }}>
                Based in India 🇮🇳<br />
                Open to remote & on-site roles<br />
                Typically responds within 24 hours
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
