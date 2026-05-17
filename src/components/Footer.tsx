import { FiLinkedin, FiMail } from 'react-icons/fi';

export function Footer() {
  return (
    <footer id="contact" style={{ padding: '64px 0 32px', borderTop: '1px solid var(--glass-border)', marginTop: '64px', textAlign: 'center' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '24px' }}>Let's Build Something Amazing</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 48px' }}>
          Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href="mailto:krishnalankapally8@gmail.com" className="btn-primary" style={{ marginBottom: '64px' }}>Say Hello</a>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '32px' }}>
          <a href="https://linkedin.com/in/krishnalankapally" target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'white'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            <FiLinkedin size={24} />
          </a>
          <a href="mailto:krishnalankapally8@gmail.com" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'white'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            <FiMail size={24} />
          </a>
        </div>
        
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} Krishna Lankapally. Built with React & TypeScript.
        </p>
      </div>
    </footer>
  );
}
