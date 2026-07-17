import { ArrowRight, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { motion } from 'framer-motion';

interface HeroProps {
  onContactClick: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  return (
    <section
      id="hero"
      style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 80px 24px',
        position: 'relative',
        zIndex: 5
      }}
    >
      {/* Background radial highlight */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(79,70,229,0.06) 0%, rgba(3,0,20,0) 70%)',
          pointerEvents: 'none',
          zIndex: -1
        }}
      ></div>

      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '60px',
          alignItems: 'center'
        }}
        className="hero-grid"
      >
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              lineHeight: 1.1,
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              marginBottom: '16px',
              letterSpacing: '-0.035em'
            }}
          >
            Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
          </h1>

          <h2
            style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '20px',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '-0.02em'
            }}
          >
            {personalInfo.title}
          </h2>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '1.1rem',
              lineHeight: 1.625,
              maxWidth: '580px',
              marginBottom: '36px'
            }}
          >
            {personalInfo.tagline}
          </p>

          {/* Call-to-actions */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px'
            }}
          >
            <button
              onClick={onContactClick}
              className="btn btn-primary"
              style={{ padding: '12px 26px' }}
            >
              Hire Me <Mail size={16} />
            </button>
            <a
              href="#projects"
              className="btn btn-secondary"
              style={{ padding: '12px 26px' }}
            >
              View Projects <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* Profile Image & Glowing Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative'
          }}
        >
          {/* Subtle rotating blur gradient */}
          <div
            style={{
              position: 'absolute',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'var(--accent-gradient)',
              filter: 'blur(45px)',
              opacity: 0.12,
              animation: 'spin-slow 20s linear infinite',
              zIndex: -1
            }}
          ></div>

          <div
            className="glass-panel glow-card"
            style={{
              padding: '10px',
              borderRadius: '24px',
              maxWidth: '320px',
              width: '100%',
              position: 'relative',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid rgba(79, 70, 229, 0.25)',
              background: 'linear-gradient(135deg, rgba(10, 10, 20, 0.85), rgba(5, 5, 12, 0.85))'
            }}
          >
            <div
              style={{
                width: '100%',
                paddingBottom: '100%', // 1:1 ratio
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid rgba(255,255,255,0.04)'
              }}
            >
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            order: 2;
          }
          .hero-grid > div:last-child {
            order: 1;
            margin-bottom: 20px;
          }
          .hero-grid button, .hero-grid a {
            justify-content: center;
            width: 100%;
          }
          .hero-grid div[style*="display: flex"] {
            justify-content: center;
            width: 100%;
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
}
