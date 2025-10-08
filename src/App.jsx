import React from 'react';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Inter, sans-serif',
      padding: '2rem'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '800px' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', fontWeight: '700' }}>
          Vector for Good
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem', opacity: '0.9' }}>
          Privacy-First Safety Intelligence | Queer Intelligence (QI)
        </p>
        <p style={{ fontSize: '1.2rem', marginBottom: '3rem', opacity: '0.8' }}>
          Empowering LGBTQ+ communities with AI-powered safety intelligence. 
          NVIDIA Inception member providing global safety data for 195+ countries.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            padding: '1rem 2rem',
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)'
          }}>
            Chat with AI Agent
          </button>
          <button style={{
            padding: '1rem 2rem',
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: '600',
            cursor: 'pointer',
            backdropFilter: 'blur(10px)'
          }}>
            Explore QSi Map
          </button>
        </div>

        <div style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>🤖 AI Agent Teams Operational</h2>
          <p style={{ fontSize: '1.1rem', opacity: '0.9' }}>
            Triple-LLM collaboration with GPT-4, Gemini Pro, and Hermes generating real safety intelligence
          </p>
        </div>

        <div style={{ marginTop: '3rem', fontSize: '1rem', opacity: '0.7' }}>
          <p>Vector for Good PBC | NVIDIA Inception Member | IQSF Partnership</p>
          <p>Phone: 619-83-QUEER (619-837-8337) | HQ: Tallinn, Estonia | US: Dover, Delaware</p>
        </div>
      </div>
    </div>
  );
}

export default App;
