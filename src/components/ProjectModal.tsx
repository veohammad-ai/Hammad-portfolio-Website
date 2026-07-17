import { useState } from 'react';
import { X, AlertCircle, CheckCircle2, Cpu, Calendar, DollarSign, Award, ArrowUpRight, Maximize2 } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onContactClick: () => void;
}

export default function ProjectModal({ project, onClose, onContactClick }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'business' | 'timeline' | 'engineering'>('overview');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (!project) return null;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'business', label: 'Problem & Solution' },
    { id: 'timeline', label: 'Timeline & Cost' },
    { id: 'engineering', label: 'Engineering Details' }
  ];

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 100,
            background: 'rgba(3, 0, 10, 0.88)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel"
            style={{
              maxWidth: '860px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-glass-hover)',
              borderRadius: '24px',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative'
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '30px 30px 20px 30px',
                borderBottom: '1px solid var(--border-glass)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: '9999px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      backgroundColor: project.status.includes('Development') ? 'rgba(245, 158, 11, 0.12)' : 'rgba(16, 185, 129, 0.12)',
                      color: project.status.includes('Development') ? '#f59e0b' : '#10b981',
                      border: '1px solid currentColor'
                    }}
                  >
                    {project.status}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                    {project.category} project
                  </span>
                </div>
                <h2
                  style={{
                    fontSize: '1.8rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.025em'
                  }}
                >
                  {project.name}
                </h2>
              </div>
              
              <button
                onClick={onClose}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '50%',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-glass)'}
                aria-label="Close details"
              >
                <X size={18} />
              </button>
            </div>

            {/* Banner with click to lightbox */}
            <div style={{ padding: '0 30px', marginTop: '20px' }}>
              <div
                onClick={() => setLightboxImage(project.image)}
                style={{
                  width: '100%',
                  height: '300px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-glass)',
                  position: 'relative',
                  cursor: 'zoom-in'
                }}
                className="group"
              >
                <img
                  src={project.image}
                  alt={project.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                {/* Overlay on hover */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0,0,0,0.3)',
                    opacity: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    gap: '6px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    transition: 'opacity 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                >
                  <Maximize2 size={16} /> Click to Enlarge (Lightbox)
                </div>
              </div>
            </div>

            {/* Tabs Selector Row */}
            <div
              style={{
                padding: '20px 30px 0 30px',
                display: 'flex',
                gap: '8px',
                borderBottom: '1px solid var(--border-glass)',
                overflowX: 'auto',
                whiteSpace: 'nowrap'
              }}
            >
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  style={{
                    padding: '12px 16px',
                    background: 'none',
                    border: 'none',
                    borderBottom: activeTab === t.id ? '2px solid var(--accent-primary)' : '2px solid transparent',
                    color: activeTab === t.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontWeight: activeTab === t.id ? 700 : 500,
                    fontSize: '0.9rem',
                    transition: 'all 0.2s'
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Content Body */}
            <div style={{ padding: '30px', flexGrow: 1, minHeight: '260px' }}>
              {activeTab === 'overview' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)' }}>
                      Overview
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                      {project.details.overview}
                    </p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text-primary)' }}>
                      Key Features
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                      {project.features.map((feat) => (
                        <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                          <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)' }}></span>
                          {feat}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text-primary)' }}>
                      Technologies used
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="glass-panel"
                          style={{
                            padding: '4px 10px',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            background: 'rgba(255,255,255,0.01)',
                            border: '1px solid var(--border-glass)'
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'business' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid #ef4444', background: 'rgba(239, 68, 68, 0.01)' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <AlertCircle size={16} /> Business Problem
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                      {project.details.problem}
                    </p>
                  </div>

                  <div className="glass-panel" style={{ padding: '20px', borderLeft: '4px solid #10b981', background: 'rgba(16, 185, 129, 0.01)' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle2 size={16} /> Solution
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                      {project.details.solution}
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'timeline' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="grid-2">
                  <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'start', gap: '14px' }}>
                    <div style={{ background: 'rgba(79, 70, 229, 0.1)', padding: '10px', borderRadius: '10px', color: 'var(--accent-primary)' }}>
                      <DollarSign size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Estimated Development Cost</h4>
                      <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px', fontFamily: 'var(--font-heading)' }}>
                        {project.estimatedCost}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                        * Quote varies based on customized client requirements and API integration scopes.
                      </p>
                    </div>
                  </div>

                  <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'start', gap: '14px' }}>
                    <div style={{ background: 'rgba(79, 70, 229, 0.1)', padding: '10px', borderRadius: '10px', color: 'var(--accent-primary)' }}>
                      <Calendar size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Estimated Timeline</h4>
                      <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px', fontFamily: 'var(--font-heading)' }}>
                        {project.developmentTime}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                        * Divided into requirement analysis, prototyping, coding sprints, and automated QA.
                      </p>
                    </div>
                  </div>
                  <style>{`
                    @media (max-width: 600px) {
                      .grid-2 { grid-template-columns: 1fr !important; }
                    }
                  `}</style>
                </motion.div>
              )}

              {activeTab === 'engineering' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Cpu size={16} style={{ color: 'var(--accent-primary)' }} /> Technical Challenges
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                      {project.details.challenges}
                    </p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Award size={16} style={{ color: '#10b981' }} /> Project Results
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                      {project.details.results}
                    </p>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '8px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ArrowUpRight size={16} style={{ color: 'var(--accent-secondary)' }} /> Future Improvements
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                      {project.details.futureImprovements}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Gallery Screenshots (thumbnails click to zoom lightbox) */}
            <div style={{ padding: '0 30px 20px 30px' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>
                Project Screenshots Gallery
              </h4>
              <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }}>
                {project.details.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    onClick={() => setLightboxImage(img)}
                    style={{
                      width: '120px',
                      height: '80px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: '1px solid var(--border-glass)',
                      cursor: 'zoom-in',
                      flexShrink: 0
                    }}
                  >
                    <img src={img} alt={`Screenshot ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Buttons */}
            <div
              style={{
                padding: '20px 30px 30px 30px',
                borderTop: '1px solid var(--border-glass)',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '12px'
              }}
            >
              <button onClick={onClose} className="btn btn-secondary">
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onContactClick();
                }}
                className="btn btn-primary"
              >
                Inquire For Similar Project
              </button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Lightbox full-screen zoom overlay */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 200,
              background: 'rgba(0, 0, 0, 0.95)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
              cursor: 'zoom-out'
            }}
          >
            <button
              onClick={() => setLightboxImage(null)}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '50%',
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={lightboxImage}
              alt="Enlarged screenshot"
              style={{
                maxWidth: '100%',
                maxHeight: '85vh',
                objectFit: 'contain',
                borderRadius: '12px',
                boxShadow: '0 10px 50px rgba(0,0,0,0.8)'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
