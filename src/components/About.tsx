import robotImg from '../assets/conversational-ai.png';

export function About() {
  return (
    <section id="about" className="section container">
      <h2 className="section-title">Professional Summary</h2>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '48px', flexWrap: 'wrap', justifyContent: 'center' }}>
        
        {/* Agent Robot */}
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
          <img src={robotImg} alt="Conversational AI Robot" className="robot-image" />
        </div>

        {/* Text */}
        <div className="glass-panel" style={{ flex: '2', minWidth: '300px', padding: '48px', lineHeight: 1.8, fontSize: '1.1rem' }}>
          <p>
            Results-driven Full-Stack Developer with 1.5 years of experience building scalable web and mobile applications at Hiking IT. 
            Experienced in developing super-app platforms, AI-powered voice assistants, service marketplaces, and multi-category e-commerce systems. 
            Passionate about modern web technologies and integrating LLMs and Conversational AI into practical, real-world solutions.
          </p>
        </div>

      </div>
    </section>
  );
}
