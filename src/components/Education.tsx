import { FiBookOpen, FiAward } from 'react-icons/fi';

export function Education() {
  return (
    <section className="section container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
        <div className="glass-panel" style={{ padding: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <FiBookOpen size={32} className="text-gradient" />
            <h3 style={{ fontSize: '1.8rem', fontWeight: 600 }}>Education</h3>
          </div>
          <div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px' }}>Bachelor of Computer Applications (BCA)</h4>
            <p style={{ color: 'var(--text-muted)' }}>Adikavi Nannaya University</p>
          </div>
        </div>
        
        <div className="glass-panel" style={{ padding: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <FiAward size={32} className="text-gradient" />
            <h3 style={{ fontSize: '1.8rem', fontWeight: 600 }}>Certifications</h3>
          </div>
          <div>
            <h4 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px' }}>Full Stack UI Development</h4>
            <p style={{ color: 'var(--text-muted)' }}>CareerIT Technology, Hyderabad</p>
          </div>
        </div>
      </div>
    </section>
  );
}
