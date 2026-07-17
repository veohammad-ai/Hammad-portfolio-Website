import { Code, Layers, Palette, Brain, Zap, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyChooseMe() {
  const cards = [
    {
      icon: <Code size={24} />,
      title: 'Clean Code',
      desc: 'Writing highly readable, documented, and maintainable code adhering to standard style guides and architectural protocols.'
    },
    {
      icon: <Layers size={24} />,
      title: 'Scalable Architecture',
      desc: 'Structuring application modules to grow seamlessly over time, using repository patterns, service isolation, and clean state routers.'
    },
    {
      icon: <Palette size={24} />,
      title: 'Modern UI/UX',
      desc: 'Creating fluid, responsive, and high-fidelity user experiences inspired by Apple, Stripe, and Linear design principles.'
    },
    {
      icon: <Brain size={24} />,
      title: 'AI Expertise',
      desc: 'Integrating state-of-the-art Large Language Models (OpenAI, Gemini) with semantic search capabilities and RAG architectures.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Fast Delivery',
      desc: 'Using automated testing pipelines, boilerplate scaffolds, and agile sprint planning to deliver features ahead of schedule.'
    },
    {
      icon: <HeartHandshake size={24} />,
      title: 'Long-Term Support',
      desc: 'Providing post-launch server maintenance, bug repairs, framework upgrades, and minor layout modifications for peace of mind.'
    }
  ];

  return (
    <section className="section" style={{ position: 'relative' }}>
      {/* Background highlight */}
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, rgba(3,0,20,0) 70%)',
          pointerEvents: 'none',
          zIndex: -1
        }}
      ></div>

      <h2 className="section-title">Why Choose <span className="text-gradient">Me?</span></h2>
      <p className="section-subtitle">
        I don't just build code; I construct business solutions with high performance, accessibility, and visual aesthetics in mind.
      </p>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}
      >
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel glow-card glass-panel-hover"
            style={{
              padding: '30px',
              border: '1px solid var(--border-glass)'
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--accent-glow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                border: '1px solid var(--border-glass)',
                color: idx % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)'
              }}
            >
              {card.icon}
            </div>

            <h3
              style={{
                fontSize: '1.2rem',
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-primary)',
                marginBottom: '10px'
              }}
            >
              {card.title}
            </h3>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                lineHeight: 1.5
              }}
            >
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
