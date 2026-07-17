import { useState } from 'react';
import { projects } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ArrowUpRight, Search, Tag, X, Calendar, DollarSign, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectsProps {
  onProjectSelect: (project: Project) => void;
}

export default function Projects({ onProjectSelect }: ProjectsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'mobile' | 'web' | 'extension' | 'ai'>('all');
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'web', label: 'Web & SaaS' },
    { id: 'extension', label: 'Extensions' },
    { id: 'ai', label: 'AI Solutions' }
  ];

  // Extract all unique technologies from our projects
  const allTechs = Array.from(
    new Set(projects.flatMap((p) => p.technologies))
  ).sort();

  const toggleTechFilter = (tech: string) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setActiveCategory('all');
    setSelectedTechs([]);
  };

  // Filter projects by Search term, Category, and Selected Technologies
  const filteredProjects = projects.filter((project) => {
    // Search match
    const searchMatch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());

    // Category match
    const categoryMatch = activeCategory === 'all' || project.category === activeCategory;

    // Tech match (must contain all selected technologies)
    const techMatch =
      selectedTechs.length === 0 ||
      selectedTechs.every((tech) => project.technologies.includes(tech));

    return searchMatch && categoryMatch && techMatch;
  });

  return (
    <section id="projects" className="section">
      <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
      <p className="section-subtitle">
        Explore a curated catalog of custom mobile apps, AI integrations, and full-stack SaaS products built with clear pricing and delivery sprints.
      </p>

      {/* Filter and Search Panel */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          marginBottom: '40px',
          border: '1px solid var(--border-glass)',
          background: 'var(--bg-glass)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
      >
        {/* Search Bar & Category Toggle */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1.8fr',
            gap: '20px',
            alignItems: 'center'
          }}
          className="search-row"
        >
          {/* Search Box */}
          <div style={{ position: 'relative', width: '100%' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-control"
              style={{
                width: '100%',
                paddingLeft: '42px',
                borderRadius: '10px'
              }}
            />
          </div>

          {/* Category Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              paddingBottom: '4px'
            }}
            className="category-tabs"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className="btn"
                style={{
                  padding: '8px 16px',
                  fontSize: '0.8rem',
                  whiteSpace: 'nowrap',
                  background: activeCategory === cat.id ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.02)',
                  color: activeCategory === cat.id ? '#ffffff' : 'var(--text-secondary)',
                  border: activeCategory === cat.id ? '1px solid transparent' : '1px solid var(--border-glass)'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tech Selector Filter (Multi-select) */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '10px',
              fontWeight: 600
            }}
          >
            <Tag size={14} /> Filter by Technologies:
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            {allTechs.map((tech) => {
              const isSelected = selectedTechs.includes(tech);
              return (
                <button
                  key={tech}
                  onClick={() => toggleTechFilter(tech)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    border: '1px solid',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-glass)',
                    background: isSelected ? 'rgba(79, 70, 229, 0.15)' : 'transparent',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear Filters indicator */}
        {(searchTerm || activeCategory !== 'all' || selectedTechs.length > 0) && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-glass)', paddingTop: '16px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Found {filteredProjects.length} matching project{filteredProjects.length !== 1 && 's'}
            </span>
            <button
              onClick={clearAllFilters}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-primary)',
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontWeight: 600
              }}
            >
              Clear all filters <X size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '30px'
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel glow-card glass-panel-hover"
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '20px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: '1px solid var(--border-glass)'
              }}
              onClick={() => onProjectSelect(project)}
            >
              {/* Image banner */}
              <div
                style={{
                  width: '100%',
                  height: '200px',
                  overflow: 'hidden',
                  position: 'relative',
                  borderBottom: '1px solid var(--border-glass)'
                }}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                
                {/* Status Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    backgroundColor: project.status.includes('Development') ? 'rgba(245, 158, 11, 0.9)' : 'rgba(16, 185, 129, 0.9)',
                    color: '#ffffff',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  {project.status}
                </div>

                {/* Category tag bubble */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    backgroundColor: 'rgba(5, 5, 12, 0.8)',
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border-glass)'
                  }}
                >
                  {project.category}
                </div>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1
                }}
              >
                {/* Header Info */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    marginBottom: '10px'
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--text-primary)',
                      lineHeight: '1.2'
                    }}
                  >
                    {project.name}
                  </h3>
                  <ArrowUpRight size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                </div>

                {/* Description */}
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.875rem',
                    lineHeight: 1.5,
                    marginBottom: '20px',
                    flexGrow: 1
                  }}
                >
                  {project.description.length > 120
                    ? `${project.description.substring(0, 120)}...`
                    : project.description}
                </p>

                {/* Budget & Timeline Metrics */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                    borderTop: '1px solid var(--border-glass)',
                    paddingTop: '14px',
                    marginBottom: '14px',
                    fontSize: '0.8rem'
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <DollarSign size={12} /> Budget (Est.)
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 700, marginTop: '2px' }}>
                      {project.estimatedCost}
                    </div>
                  </div>
                  <div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={12} /> Timeline
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: 700, marginTop: '2px' }}>
                      {project.developmentTime}
                    </div>
                  </div>
                </div>

                {/* Tech Badges */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    borderTop: '1px solid var(--border-glass)',
                    paddingTop: '14px',
                    marginBottom: '20px'
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        background: 'rgba(255,255,255,0.01)',
                        border: '1px solid var(--border-glass)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, padding: '3px 0' }}>
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Actions row */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    className="btn btn-tertiary"
                    style={{ flex: 1.2, padding: '8px 10px', fontSize: '0.75rem', fontWeight: 700 }}
                    onClick={() => onProjectSelect(project)}
                  >
                    View Details
                  </button>
                  <a
                    href="#live-demo"
                    onClick={(e) => { e.preventDefault(); alert("Live Demo Placeholder: In production, this link directs visitors to the active deployment domain."); }}
                    className="btn btn-tertiary"
                    style={{ flex: 0.9, padding: '8px 10px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                  >
                    <ExternalLink size={12} /> Demo
                  </a>
                  <a
                    href="#github"
                    onClick={(e) => { e.preventDefault(); alert("GitHub Code Repository: Redirects to the project's source code file tree."); }}
                    className="btn btn-tertiary"
                    style={{ flex: 0.9, padding: '8px 10px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty Search State */}
      {filteredProjects.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 24px', color: 'var(--text-secondary)' }}>
          <Search size={36} style={{ color: 'var(--text-muted)', marginBottom: '14px' }} />
          <h3>No matching projects found</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '6px' }}>
            Try refining your search term, category tab, or technology filters.
          </p>
          <button onClick={clearAllFilters} className="btn btn-secondary" style={{ marginTop: '20px' }}>
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
