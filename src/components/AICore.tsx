export function AICore() {
  return (
    <div className="ai-core-container">
      <div className="ai-ring ai-ring-1"></div>
      <div className="ai-ring ai-ring-2"></div>
      <div className="ai-ring ai-ring-3"></div>
      <div className="ai-core-center"></div>
      
      {/* Floating particles */}
      <div className="ai-particle" style={{ top: '20%', left: '30%', animationDelay: '0s' }}></div>
      <div className="ai-particle" style={{ top: '60%', left: '80%', animationDelay: '1s' }}></div>
      <div className="ai-particle" style={{ top: '80%', left: '20%', animationDelay: '2s' }}></div>
      <div className="ai-particle" style={{ top: '30%', left: '70%', animationDelay: '3s' }}></div>
    </div>
  );
}
