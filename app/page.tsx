export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '3rem',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, var(--crimson), var(--gold))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          YT Platform
        </h1>
        <p style={{
          fontSize: '1.2rem',
          color: 'var(--text2)',
          marginBottom: '2rem'
        }}>
          Trading platform for crypto and forex
        </p>
        <div style={{
          padding: '1rem',
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          fontSize: '0.9rem',
          color: 'var(--text3)'
        }}>
          <p>✅ Vercel Web Analytics enabled</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
            Analytics will track page views and user interactions
          </p>
        </div>
      </div>
    </main>
  );
}
