import React, { useState } from 'react';
import config from '../config';

/**
 * API Test Component
 * For debugging backend connectivity
 */
export default function APITest() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const testBackendConnection = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      console.log('Testing backend at:', config.API_BASE_URL);
      const res = await fetch(`${config.API_BASE_URL}/admin/auth/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: 'admin@crms.com',
          password: 'admin123'
        })
      });

      const data = await res.json();
      setResponse(data);
      console.log('Response:', data);
    } catch (err) {
      setError(err.message);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Backend Connection Test</h2>
      <p>API Base URL: {config.API_BASE_URL}</p>
      
      <button 
        onClick={testBackendConnection}
        disabled={loading}
        style={{
          padding: '10px 20px',
          backgroundColor: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        {loading ? 'Testing...' : 'Test Backend Connection'}
      </button>

      {error && (
        <div style={{ color: 'red', marginTop: '20px' }}>
          <h3>Error:</h3>
          <pre>{error}</pre>
        </div>
      )}

      {response && (
        <div style={{ color: 'green', marginTop: '20px' }}>
          <h3>Response:</h3>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
