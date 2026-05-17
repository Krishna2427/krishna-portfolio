import { FiLinkedin, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { AICore } from './AICore';

export function Hero() {
  return (
    <header className="section container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
      <div className="hero-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '32px' }}>
        
        <div className="hero-text animate-fade-in" style={{ maxWidth: '700px', display: 'flex', flexDirection: 'column' }}>
          <p style={{ color: 'var(--accent-color)', fontWeight: 600, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>Hello, I'm</p>
          <h1 style={{ fontSize: '5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '24px' }}>
            Krishna <span className="text-gradient">Lankapally</span>
          </h1>
          <h2 style={{ fontSize: '2rem', color: 'var(--text-muted)', marginBottom: '32px', fontWeight: 400 }}>
            Full-Stack Developer building <span style={{ color: 'var(--text-main)' }}>scalable applications</span> & <span style={{ color: 'var(--text-main)' }}>AI-powered</span> experiences.
          </h2>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '48px' }}>
            <a href="#contact" className="btn-primary">Get In Touch</a>
            <a href="https://linkedin.com/in/krishnalankapally" target="_blank" rel="noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiLinkedin size={20} /> LinkedIn
            </a>
          </div>
          <div className="hero-contact" style={{ display: 'flex', gap: '24px', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiMapPin size={18} /> Andhra Pradesh, India
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiPhone size={18} /> +91-9618479546
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiMail size={18} /> krishnalankapally8@gmail.com
            </div>
          </div>
        </div>

        <div className="animate-fade-in delay-200" style={{ display: 'flex', justifyContent: 'center' }}>
          <AICore />
        </div>

      </div>
    </header>
  );
}
