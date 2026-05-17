export function Navigation() {
  return (
    <nav style={{ padding: '24px 0', borderBottom: '1px solid var(--glass-border)', background: 'rgba(11, 15, 25, 0.8)', backdropFilter: 'blur(10px)', position: 'fixed', width: '100%', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 700 }} className="text-gradient">KL</div>
        <div style={{ display: 'flex', gap: '24px', fontWeight: 500 }}>
          <a href="#about" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>About</a>
          <a href="#experience" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>Experience</a>
          <a href="#skills" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = 'var(--accent-color)'} onMouseOut={e => e.currentTarget.style.color = 'inherit'}>Skills</a>
        </div>
      </div>
    </nav>
  );
}
