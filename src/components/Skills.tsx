import { useState } from 'react';
import { skills } from '../data/portfolioData';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend' | 'ai-extensions'>('all');

  const tabs = [
    { id: 'all', label: 'All Tech' },
    { id: 'ai-extensions', label: 'AI & Extensions' },
    { id: 'frontend', label: 'Frontend / Mobile' },
    { id: 'backend', label: 'Backend / Database' }
  ];

  const filteredSkills = skills.filter((skill) => {
    if (activeTab === 'all') return true;
    return skill.category === activeTab;
  });

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical <span className="text-gradient">Skillset</span></h2>
      <p className="section-subtitle">
        A curated list of frameworks, languages, cloud tools, and machine learning interfaces I use to deliver end-to-end applications.
      </p>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '50px',
          flexWrap: 'wrap'
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className="btn"
            style={{
              padding: '10px 20px',
              fontSize: '0.9rem',
              background: activeTab === tab.id ? 'var(--accent-gradient)' : 'var(--bg-glass)',
              color: activeTab === tab.id ? '#ffffff' : 'var(--text-secondary)',
              border: activeTab === tab.id ? '1px solid transparent' : '1px solid var(--border-glass)',
              boxShadow: activeTab === tab.id ? '0 4px 12px rgba(99, 102, 241, 0.25)' : 'none'
            }}
          >
            {tab.id === 'ai-extensions' && <Sparkles size={14} style={{ marginRight: '6px', display: 'inline' }} />}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '24px'
        }}
      >
        {filteredSkills.map((skill, index) => (
          <motion.div
            key={skill.name}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, delay: index * 0.03, ease: 'easeOut' }}
            className="glass-panel glow-card glass-panel-hover"
            style={{
              padding: '24px',
              position: 'relative',
              border: '1px solid var(--border-glass)'
            }}
          >
            {/* Header info */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px'
              }}
            >
              <h4
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-heading)'
                }}
              >
                {skill.name}
              </h4>
              <span
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  color: 'var(--accent-primary)'
                }}
              >
                {skill.level}%
              </span>
            </div>

            {/* Progress Track */}
            <div
              style={{
                width: '100%',
                height: '6px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '9999px',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              {/* Active Fill */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut', delay: index * 0.02 }}
                style={{
                  height: '100%',
                  background: 'var(--accent-gradient)',
                  borderRadius: '9999px',
                  boxShadow: '0 0 10px rgba(99, 102, 241, 0.5)'
                }}
              ></motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
