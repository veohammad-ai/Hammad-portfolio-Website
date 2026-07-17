import { experiences, education } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ExperienceEducation() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience & <span className="text-gradient">Education</span></h2>
      <p className="section-subtitle">
        A timeline of my professional developer milestones, education, and technical assignments.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '50px',
          alignItems: 'start'
        }}
        className="timeline-grid"
      >
        {/* Experience Timeline */}
        <div>
          <h3
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)',
              marginBottom: '32px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <Briefcase size={22} className="text-indigo-400" style={{ color: 'var(--accent-primary)' }} />
            Work History
          </h3>

          <div
            style={{
              position: 'relative',
              paddingLeft: '32px',
              borderLeft: '2px solid var(--border-glass)'
            }}
          >
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{
                  position: 'relative',
                  marginBottom: '40px'
                }}
              >
                {/* Timeline Dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: '-42px',
                    top: '4px',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: 'var(--accent-gradient)',
                    border: '4px solid var(--bg-primary)',
                    boxShadow: '0 0 0 2px var(--border-glass-hover)'
                  }}
                ></div>

                {/* Content Card */}
                <div
                  className="glass-panel glow-card"
                  style={{
                    padding: '30px',
                    border: '1px solid var(--border-glass)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'start',
                      flexWrap: 'wrap',
                      gap: '12px',
                      marginBottom: '16px'
                    }}
                  >
                    <div>
                      <h4
                        style={{
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          fontFamily: 'var(--font-heading)'
                        }}
                      >
                        {exp.role}
                      </h4>
                      <p style={{ fontSize: '0.95rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                        {exp.company}
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                        background: 'var(--bg-glass)',
                        padding: '4px 12px',
                        borderRadius: '9999px',
                        border: '1px solid var(--border-glass)'
                      }}
                    >
                      <Calendar size={14} />
                      {exp.duration}
                    </div>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '20px', lineHeight: '1.6' }}>
                    {exp.description}
                  </p>

                  <h5 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
                    Key Contributions:
                  </h5>
                  <ul
                    style={{
                      padding: 0,
                      margin: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}
                  >
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'start',
                          gap: '10px',
                          fontSize: '0.9rem',
                          color: 'var(--text-secondary)',
                          lineHeight: '1.5'
                        }}
                      >
                        <span
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--accent-primary)',
                            marginTop: '7px',
                            flexShrink: 0
                          }}
                        ></span>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div>
          <h3
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)',
              marginBottom: '32px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <GraduationCap size={22} className="text-purple-400" style={{ color: 'var(--accent-secondary)' }} />
            Education
          </h3>

          <div
            style={{
              position: 'relative',
              paddingLeft: '32px',
              borderLeft: '2px solid var(--border-glass)'
            }}
          >
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{
                  position: 'relative',
                  marginBottom: '30px'
                }}
              >
                {/* Timeline Dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: '-42px',
                    top: '4px',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    background: 'var(--accent-gradient)',
                    border: '4px solid var(--bg-primary)',
                    boxShadow: '0 0 0 2px var(--border-glass-hover)'
                  }}
                ></div>

                {/* Content Card */}
                <div
                  className="glass-panel glow-card"
                  style={{
                    padding: '28px',
                    border: '1px solid var(--border-glass)'
                  }}
                >
                  <h4
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      fontFamily: 'var(--font-heading)',
                      marginBottom: '8px'
                    }}
                  >
                    {edu.degree}
                  </h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                    {edu.institution}
                  </p>

                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)'
                      }}
                    >
                      <MapPin size={14} />
                      {edu.location}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)'
                      }}
                    >
                      <Calendar size={14} />
                      {edu.duration}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .timeline-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
