export default function TechStackMarquee() {
  const row1 = [
    { name: 'Flutter', color: '#02569B' },
    { name: 'React', color: '#61DAFB' },
    { name: 'Next.js', color: '#ffffff' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'Firebase', color: '#FFCA28' },
    { name: 'Supabase', color: '#3ECF8E' },
    { name: 'Laravel', color: '#FF2D20' }
  ];

  const row2 = [
    { name: 'PHP', color: '#777BB4' },
    { name: 'MySQL', color: '#4479A1' },
    { name: 'PostgreSQL', color: '#4169E1' },
    { name: 'GitHub', color: '#ffffff' },
    { name: 'OpenAI', color: '#10A37F' },
    { name: 'Gemini', color: '#1A73E8' },
    { name: 'Chrome Extension API', color: '#4285F4' }
  ];

  // Double items array to create infinite scroll effect
  const marqueeItems1 = [...row1, ...row1, ...row1, ...row1];
  const marqueeItems2 = [...row2, ...row2, ...row2, ...row2];

  return (
    <section className="section" style={{ overflow: 'hidden', paddingBottom: '60px' }}>
      <h2 className="section-title">My <span className="text-gradient">Tech Stack</span></h2>
      <p className="section-subtitle">
        The toolkits and languages I utilize to engineer secure, fast, and feature-rich digital products. Hover to pause and inspect.
      </p>

      {/* Marquee Rows wrapper */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
        
        {/* Row 1: Left scrolling */}
        <div className="marquee-container" style={{ maskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)' }}>
          <div className="marquee-content" style={{ display: 'flex', gap: '20px', animation: 'scroll-left 35s linear infinite' }}>
            {marqueeItems1.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '12px 24px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  border: '1px solid var(--border-glass)',
                  background: 'var(--bg-glass)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.08) translateY(-4px)';
                  e.currentTarget.style.borderColor = item.color;
                  e.currentTarget.style.boxShadow = `0 10px 20px -10px ${item.color}, 0 0 15px -5px ${item.color}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'var(--border-glass)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                {/* Tech indicator dot */}
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    boxShadow: `0 0 10px ${item.color}`
                  }}
                ></span>
                {item.name}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right scrolling */}
        <div className="marquee-container" style={{ maskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)' }}>
          <div className="marquee-content" style={{ display: 'flex', gap: '20px', animation: 'scroll-right 35s linear infinite' }}>
            {marqueeItems2.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '12px 24px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  border: '1px solid var(--border-glass)',
                  background: 'var(--bg-glass)',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.08) translateY(-4px)';
                  e.currentTarget.style.borderColor = item.color;
                  e.currentTarget.style.boxShadow = `0 10px 20px -10px ${item.color}, 0 0 15px -5px ${item.color}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'var(--border-glass)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                {/* Tech indicator dot */}
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    boxShadow: `0 0 10px ${item.color}`
                  }}
                ></span>
                {item.name}
              </div>
            ))}
          </div>
        </div>
        
      </div>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.33%, 0, 0); }
        }
        @keyframes scroll-right {
          0% { transform: translate3d(-33.33%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .marquee-container:hover .marquee-content {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
}
