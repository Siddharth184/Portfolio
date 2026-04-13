import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, ExternalLink, BookOpen } from 'lucide-react';
import { fetchGitHubRepos } from '../utils/github';

export default function GitHub() {
  const [repos, setRepos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showAll, setShowAll] = useState(false);

  // Default username if not passed otherwise
  const githubUsername = 'Siddharth184';

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const reposData = await fetchGitHubRepos(githubUsername);

      if (!reposData) {
        setError(true);
      } else {
        setRepos(reposData);
      }
      setLoading(false);
    };
    load();
  }, [githubUsername]);

  return (
    <section id="github" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">Open Source</p>
          <h2 className="section-title">GitHub activity.</h2>
          <p className="section-subtitle" style={{ marginBottom: '48px' }}>
            Explore my open-source projects and contributions.
          </p>
        </motion.div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              style={{
                width: 32, height: 32, border: '2px solid var(--border)',
                borderTopColor: 'var(--text-primary)', borderRadius: '50%',
                margin: '0 auto',
              }}
            />
          </div>
        )}

        {error && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="clean-card"
            style={{ textAlign: 'center', padding: '60px' }}
          >
            <GitBranch size={32} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
              Unable to load GitHub data at the moment.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px' }}>
              Visit my profile directly on GitHub.
            </p>
          </motion.div>
        )}

        {!loading && !error && repos && (
          <>
            {/* Activity Graph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="clean-card"
              style={{
                marginBottom: '32px',
                padding: '24px',
                display: 'flex',
                justifyContent: 'center',
                overflowX: 'auto',
                border: '1px solid var(--border)',
              }}
            >
              <img
                src={`https://ghchart.rshah.org/22c55e/${githubUsername}`}
                alt={`${githubUsername}'s GitHub Contribution Graph`}
                style={{
                  minWidth: '500px',
                  width: '100%',
                  maxWidth: '800px',
                  objectFit: 'contain',
                }}
              />
            </motion.div>

            {/* Repos grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '16px',
            }}>
              {(showAll ? repos : repos.slice(0, 3)).map((repo, i) => (
                <motion.a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="clean-card"
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BookOpen size={16} style={{ color: 'var(--text-muted)' }} />
                      <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {repo.name}
                      </span>
                    </div>
                    <ExternalLink size={14} style={{ color: 'var(--text-muted)' }} />
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0' }}>
                    {repo.description}
                  </p>
                </motion.a>
              ))}
            </div>

            {/* Show All Toggle */}
            {repos.length > 3 && (
              <div style={{ textAlign: 'center', marginTop: '32px' }}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowAll(!showAll)}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '100px',
                    border: '1px solid var(--border-bright)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  {showAll ? 'Show less' : 'View all repositories'}
                </motion.button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
