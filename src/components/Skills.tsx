import { FiLayout, FiTerminal, FiDatabase, FiCpu } from 'react-icons/fi';

export function Skills() {
  return (
    <section id="skills" className="section container">
      <h2 className="section-title">Technical Skills</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        
        {/* Frontend */}
        <div className="glass-panel" style={{ padding: '32px', transition: 'transform 0.3s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={e => e.currentTarget.style.transform = 'none'}>
          <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', color: 'var(--accent-color)', marginBottom: '24px' }}>
            <FiLayout size={32} />
          </div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Frontend</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>React.js, React Native, TypeScript, JavaScript (ES6+), HTML5, CSS3</p>
        </div>

        {/* Backend */}
        <div className="glass-panel" style={{ padding: '32px', transition: 'transform 0.3s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={e => e.currentTarget.style.transform = 'none'}>
          <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '12px', color: '#ec4899', marginBottom: '24px' }}>
            <FiTerminal size={32} />
          </div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Backend</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>Node.js, NestJS, Express.js, REST API Design & Development</p>
        </div>

        {/* Database */}
        <div className="glass-panel" style={{ padding: '32px', transition: 'transform 0.3s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={e => e.currentTarget.style.transform = 'none'}>
          <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '12px', color: '#38bdf8', marginBottom: '24px' }}>
            <FiDatabase size={32} />
          </div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Database</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>PostgreSQL, MySQL, SQL Query Optimization</p>
        </div>

        {/* AI / Voice */}
        <div className="glass-panel" style={{ padding: '32px', transition: 'transform 0.3s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseOut={e => e.currentTarget.style.transform = 'none'}>
          <div style={{ display: 'inline-flex', padding: '12px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: '#10b981', marginBottom: '24px' }}>
            <FiCpu size={32} />
          </div>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>AI / Voice Tech</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>LLM Integration, LangChain, OCR Integration, Voice-to-Text Workflows, Tool Calling</p>
        </div>
        
      </div>
    </section>
  );
}
