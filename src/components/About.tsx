import { personalInfo } from '../data/portfolioData';
import { ShieldCheck, Target, HeartHandshake, Code } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const cards = [
    {
      icon: <ShieldCheck size={24} className="text-indigo-400" style={{ color: 'var(--accent-primary)' }} />,
      title: 'Professional Mindset',
      desc: 'Writing maintainable, scalable, and self-documenting code. I favor Clean Architecture, single-responsibility modules, and testability.'
    },
    {
      icon: <HeartHandshake size={24} className="text-purple-400" style={{ color: 'var(--accent-secondary)' }} />,
      title: 'Working Style',
      desc: 'Collaborative, transparent, and iterative. I participate actively in planning, communicate blocker issues early, and deliver value in sprints.'
    },
    {
      icon: <Target size={24} className="text-pink-400" style={{ color: '#ec4899' }} />,
      title: 'Career Goals',
      desc: 'Building intelligent applications that bridge mobile accessibility with state-of-the-art AI large language models and automations.'
    }
  ];

  const favoriteTech = [
    'Flutter & Dart', 'OpenAI & Gemini API', 'Chrome Extension APIs', 
    'React', 'Next.js', 'TypeScript', 'Laravel', 'Supabase', 'PostgreSQL'
  ];

  return (
    <section id="about" className="section">
      {/* Title */}
      <h2 className="section-title">About <span className="text-gradient">Hafiz Hammad</span></h2>
      <p className="section-subtitle">
        Bridging the gap between beautiful client interfaces and scalable, automated backend intelligence.
      </p>

      {/* Grid Content */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '50px',
          alignItems: 'start',
          marginBottom: '50px'
        }}
        className="about-grid"
      >
        {/* Biography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3
            style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              marginBottom: '20px',
              color: 'var(--text-primary)'
            }}
          >
            Who I Am & What I Stand For
          </h3>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              lineHeight: 1.7,
              marginBottom: '24px'
            }}
          >
            {personalInfo.about}
          </p>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.05rem',
              lineHeight: 1.7,
              marginBottom: '32px'
            }}
          >
            In my freelance career and personal products, I specialize in combining modern, clean frontend setups (like Flutter and React) with Chrome extension scripts, cloud services, and AI APIs. I focus on solutions that solve concrete business problems, minimize execution latency, and delight users.
          </p>

          <h4
            style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Code size={18} style={{ color: 'var(--accent-primary)' }} /> Core Stack I Enjoy:
          </h4>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px'
            }}
          >
            {favoriteTech.map((tech) => (
              <span
                key={tech}
                className="glass-panel"
                style={{
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-glass)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Mindset Cards */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel glow-card glass-panel-hover"
              style={{
                padding: '28px',
                display: 'flex',
                gap: '20px',
                alignItems: 'start'
              }}
            >
              <div
                style={{
                  background: 'var(--accent-glow)',
                  padding: '12px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border-glass)'
                }}
              >
                {card.icon}
              </div>
              <div>
                <h4
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    marginBottom: '8px',
                    color: 'var(--text-primary)'
                  }}
                >
                  {card.title}
                </h4>
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem',
                    lineHeight: 1.5
                  }}
                >
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
