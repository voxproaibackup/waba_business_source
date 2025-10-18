import React from 'react';

const TestComponent = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f0f0',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ color: '#25D366', marginBottom: '16px' }}>
          🚀 WhatsApp Business App - Working!
        </h1>
        <p style={{ color: '#666', fontSize: '16px' }}>
          The application is loading correctly.
        </p>
        <div style={{ marginTop: '20px' }}>
          <a
            href="/dashboard"
            style={{
              padding: '12px 24px',
              backgroundColor: '#25D366',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '8px',
              display: 'inline-block'
            }}
          >
            Go to Dashboard (Test Auth)
          </a>
        </div>
      </div>
    </div>
  );
};

export default TestComponent;