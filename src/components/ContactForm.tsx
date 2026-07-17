import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$5,000 - $10,000',
    details: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const budgetOptions = [
    'Less than $2,500',
    '$2,500 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000+'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim()) nextErrors.name = 'Please enter your name';
    
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!formData.details.trim()) nextErrors.details = 'Please provide details about your project';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setStatus('submitting');

    // Simulate server request delay
    setTimeout(() => {
      setStatus('success');
      
      // Fire premium interactive confetti celebration!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#3b82f6', '#10b981']
      });

      // Reset Form fields
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '$5,000 - $10,000',
        details: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative' }}>
      {/* Background decoration grid / blur */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, rgba(3,0,20,0) 70%)',
          pointerEvents: 'none',
          zIndex: -1
        }}
      ></div>

      <h2 className="section-title">Get In <span className="text-gradient">Touch</span></h2>
      <p className="section-subtitle">
        Have a project in mind, want to hire me, or just chat about AI developments? Send a message and let's get started.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.8fr 1.2fr',
          gap: '50px',
          alignItems: 'start'
        }}
        className="contact-grid"
      >
        {/* Contact Info Details Column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}
        >
          <div>
            <h3
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-primary)',
                marginBottom: '14px'
              }}
            >
              Let's build something great.
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              I am open to freelance projects, remote positions, and full-time contracts. I answer emails and contact submissions within 24 hours.
            </p>
          </div>

          <div
            className="glass-panel"
            style={{
              padding: '30px',
              border: '1px solid var(--border-glass)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}
          >
            {/* Email card */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  background: 'var(--accent-glow)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--border-glass)',
                  flexShrink: 0
                }}
              >
                <Mail size={18} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Email Me</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', transition: 'color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  >
                    {personalInfo.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid var(--border-glass)',
                      borderRadius: '4px',
                      padding: '4px',
                      cursor: 'pointer',
                      color: copied ? '#10b981' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      transition: 'all 0.2s'
                    }}
                    title="Copy Email Address"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  background: 'var(--accent-glow)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--border-glass)',
                  flexShrink: 0
                }}
              >
                <Phone size={18} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Call Me</p>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  background: 'var(--accent-glow)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-primary)',
                  border: '1px solid var(--border-glass)',
                  flexShrink: 0
                }}
              >
                <MapPin size={18} />
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Location</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {personalInfo.location}
                </p>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  background: 'rgba(37, 211, 102, 0.1)',
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#25D366',
                  border: '1px solid rgba(37, 211, 102, 0.25)',
                  flexShrink: 0
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.728-1.46L0 24zm6.09-3.922l.33.197c1.554.922 3.19 1.41 4.887 1.411 5.485 0 9.948-4.467 9.95-9.957.002-2.66-1.033-5.159-2.915-7.04C15.517 2.809 13.024 1.775 10.36 1.775c-5.491 0-9.958 4.469-9.96 9.958-.001 1.785.467 3.528 1.354 5.064l.22.383-1.0 3.654 3.738-.98c1.488.813 3.161 1.242 4.845 1.242zm9.155-7.391c-.246-.123-1.455-.718-1.68-.8-.225-.082-.389-.123-.553.123-.164.246-.635.8-.778.963-.143.164-.286.185-.532.062-.246-.123-1.039-.383-1.979-1.222-.73-.652-1.224-1.458-1.367-1.704-.143-.246-.015-.379.108-.501.111-.11.246-.288.37-.432.123-.144.164-.246.246-.41.082-.164.041-.308-.021-.432-.062-.123-.553-1.332-.758-1.826-.2-.482-.421-.417-.577-.425-.148-.007-.318-.009-.488-.009-.17 0-.447.064-.68.314-.233.249-.888.868-.888 2.116s.907 2.453 1.03 2.617c.123.164 1.784 2.724 4.321 3.82.604.261 1.075.417 1.442.534.607.193 1.159.166 1.597.101.488-.072 1.455-.595 1.66-1.17.205-.575.205-1.068.143-1.17-.062-.102-.225-.143-.471-.266z" />
                </svg>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>WhatsApp Chat</p>
                <a
                  href="https://wa.me/923098464855"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#25D366'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                >
                  Chat Live Now
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form Column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel"
          style={{
            padding: '40px',
            border: '1px solid var(--border-glass)',
            background: 'var(--bg-glass)'
          }}
        >
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '40px 0'
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  border: '1px solid rgba(16, 185, 129, 0.2)'
                }}
              >
                <CheckCircle2 size={30} />
              </div>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--text-primary)',
                  marginBottom: '10px'
                }}
              >
                Message Sent!
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '400px', lineHeight: 1.6 }}>
                Thank you for reaching out. I've received your request and will get back to you within 24 hours. Let's create something remarkable!
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="btn btn-secondary"
                style={{ marginTop: '28px' }}
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Row: Name and Email */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Enter your name"
                    style={{ borderColor: errors.name ? '#ef4444' : 'var(--border-glass)' }}
                  />
                  {errors.name && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '4px' }}>{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Enter your email"
                    style={{ borderColor: errors.email ? '#ef4444' : 'var(--border-glass)' }}
                  />
                  {errors.email && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '4px' }}>{errors.email}</span>}
                </div>
              </div>

              {/* Row: Company and Budget */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-row">
                <div className="form-group">
                  <label htmlFor="company" className="form-label">Company (Optional)</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="form-control"
                    placeholder="Company name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="budget" className="form-label">Project Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="form-control"
                    style={{ background: 'var(--bg-glass)', color: 'var(--text-primary)' }}
                  >
                    {budgetOptions.map((opt) => (
                      <option key={opt} value={opt} style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Textarea: Details */}
              <div className="form-group" style={{ marginBottom: '28px' }}>
                <label htmlFor="details" className="form-label">Project Details *</label>
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  value={formData.details}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Explain your project goals, timelines, or specifications..."
                  style={{ borderColor: errors.details ? '#ef4444' : 'var(--border-glass)', resize: 'vertical' }}
                ></textarea>
                {errors.details && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '4px' }}>{errors.details}</span>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn btn-primary"
                style={{ width: '100%', padding: '14px 0', fontSize: '1rem', display: 'flex', gap: '10px' }}
              >
                {status === 'submitting' ? (
                  <>
                    Sending Message... <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
