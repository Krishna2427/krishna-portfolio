export function Experience() {
  return (
    <section id="experience" className="section container">
      <h2 className="section-title">Experience</h2>
      <div className="glass-panel" style={{ padding: '48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '8px' }}>Full-Stack Developer</h3>
            <p style={{ color: 'var(--accent-color)', fontSize: '1.2rem', fontWeight: 500 }}>Hiking IT</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '20px', fontSize: '0.9rem' }}>
            1.5 Years Experience
          </div>
        </div>
        
        <ul style={{ listStylePosition: 'inside', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '6px', color: 'var(--accent-color)' }}>•</div> Architected a comprehensive super-app platform supporting multi-category product purchasing and a service booking marketplace.</li>
          <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '6px', color: 'var(--accent-color)' }}>•</div> Built a service marketplace connecting users with electricians, plumbers, daily labour workers, and more — handling real-time availability.</li>
          <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '6px', color: 'var(--accent-color)' }}>•</div> Designed scalable REST APIs using Node.js and NestJS to handle high-volume concurrent requests with optimized PostgreSQL queries, reducing latency by 35%.</li>
          <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '6px', color: 'var(--accent-color)' }}>•</div> Developed cross-platform mobile features using React Native and TypeScript ensuring consistent experience across iOS & Android.</li>
          <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '6px', color: 'var(--accent-color)' }}>•</div> Developed an AI-powered conversational voice assistant using LLMs and LangChain, enabling voice commands for product search and cart management.</li>
          <li style={{ display: 'flex', gap: '12px' }}><div style={{ marginTop: '6px', color: 'var(--accent-color)' }}>•</div> Integrated OCR-based product recognition allowing users to upload handwritten or printed product names to retrieve relevant products.</li>
        </ul>
      </div>
    </section>
  );
}
