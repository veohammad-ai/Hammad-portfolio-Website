import { services } from '../data/portfolioData';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services() {
  return (
    <section id="services" className="section">
      <h2 className="section-title">Services <span className="text-gradient">I Offer</span></h2>
      <p className="section-subtitle">
        Providing end-to-end engineering from concept architecture to final application deployment, tailored for startups and global enterprises.
      </p>

      {/* Services Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '28px'
        }}
      >
        {services.map((service, index) => {
          // Dynamic Lucide icon resolution
          const LucideIcon = (Icons as any)[service.icon] || Icons.Cpu;

          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel glow-card glass-panel-hover"
              style={{
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: '1px solid var(--border-glass)'
              }}
            >
              {/* Icon */}
              <div
                style={{
                  background: 'var(--accent-glow)',
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  border: '1px solid var(--border-glass)',
                  color: 'var(--accent-primary)'
                }}
              >
                <LucideIcon size={24} />
              </div>

              {/* Title & Description */}
              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--text-primary)',
                  marginBottom: '12px'
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  marginBottom: '24px',
                  flexGrow: 1
                }}
              >
                {service.description}
              </p>

              {/* Features bullets */}
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  borderTop: '1px solid var(--border-glass)',
                  paddingTop: '20px'
                }}
              >
                {service.features.map((feat, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <span
                      style={{
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--accent-primary)'
                      }}
                    ></span>
                    {feat}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
