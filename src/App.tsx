import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import TechStackMarquee from './components/TechStackMarquee';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import ExperienceEducation from './components/ExperienceEducation';
import WhyChooseMe from './components/WhyChooseMe';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import type { Project } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Monitor Scroll Progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor Loading Screen Fade-out
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      
      {/* Scroll Progress Bar */}
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>

      {/* Splash Loading Screen */}
      {isLoading && (
        <div className="loading-screen">
          <div className="loader-spinner"></div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)', letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
            HAMMAD<span style={{ color: 'var(--accent-primary)' }}>.DEV</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '6px' }}>Preparing interactive portfolio...</p>
        </div>
      )}

      {/* Infinite Animated Background Layer */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-1"></div>
        <div className="aurora-blob aurora-2"></div>
        <div className="aurora-blob aurora-3"></div>
      </div>

      {/* Grid Mesh Overlay */}
      <div className="grid-overlay"></div>

      {/* Fixed Sticky Header Navigation */}
      <Navbar onContactClick={() => scrollToSection('contact')} />

      {/* Main Container */}
      <main style={{ width: '100%' }}>
        {/* Hero Section */}
        <Hero onContactClick={() => scrollToSection('contact')} />

        {/* Divider line */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', height: '1px', background: 'var(--border-glass)' }}></div>

        {/* About Section */}
        <About />

        {/* Divider line */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', height: '1px', background: 'var(--border-glass)' }}></div>

        {/* Skills Section */}
        <Skills />

        {/* Divider line */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', height: '1px', background: 'var(--border-glass)' }}></div>

        {/* Services Section */}
        <Services />

        {/* Tech Stack Horizontal Marquees */}
        <TechStackMarquee />

        {/* Divider line */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', height: '1px', background: 'var(--border-glass)' }}></div>

        {/* Featured Projects Grid */}
        <Projects onProjectSelect={(proj) => setSelectedProject(proj)} />

        {/* Divider line */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', height: '1px', background: 'var(--border-glass)' }}></div>

        {/* Experience & Education Timelines */}
        <ExperienceEducation />

        {/* Divider line */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', height: '1px', background: 'var(--border-glass)' }}></div>

        {/* Why Choose Me features */}
        <WhyChooseMe />

        {/* Divider line */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', height: '1px', background: 'var(--border-glass)' }}></div>

        {/* Contact form and Details */}
        <ContactForm />
      </main>

      {/* Footer Branding and Social links */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/923098464855"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.517 2.266 2.27 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.503-5.728-1.46L0 24zm6.09-3.922l.33.197c1.554.922 3.19 1.41 4.887 1.411 5.485 0 9.948-4.467 9.95-9.957.002-2.66-1.033-5.159-2.915-7.04C15.517 2.809 13.024 1.775 10.36 1.775c-5.491 0-9.958 4.469-9.96 9.958-.001 1.785.467 3.528 1.354 5.064l.22.383-1.0 3.654 3.738-.98c1.488.813 3.161 1.242 4.845 1.242zm9.155-7.391c-.246-.123-1.455-.718-1.68-.8-.225-.082-.389-.123-.553.123-.164.246-.635.8-.778.963-.143.164-.286.185-.532.062-.246-.123-1.039-.383-1.979-1.222-.73-.652-1.224-1.458-1.367-1.704-.143-.246-.015-.379.108-.501.111-.11.246-.288.37-.432.123-.144.164-.246.246-.41.082-.164.041-.308-.021-.432-.062-.123-.553-1.332-.758-1.826-.2-.482-.421-.417-.577-.425-.148-.007-.318-.009-.488-.009-.17 0-.447.064-.68.314-.233.249-.888.868-.888 2.116s.907 2.453 1.03 2.617c.123.164 1.784 2.724 4.321 3.82.604.261 1.075.417 1.442.534.607.193 1.159.166 1.597.101.488-.072 1.455-.595 1.66-1.17.205-.575.205-1.068.143-1.17-.062-.102-.225-.143-.471-.266z" />
        </svg>
      </a>

      {/* Project Details Dialog overlay */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onContactClick={() => scrollToSection('contact')}
        />
      )}
    </div>
  );
}
