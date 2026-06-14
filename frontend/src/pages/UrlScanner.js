import React, { useState } from 'react';
import api from '../services/api';
import AnalysisResult from '../components/AnalysisResult';

export default function UrlScanner() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await api.post('/scan/url', { url });
      setResult(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Check your API key configuration.');
    } finally {
      setLoading(false);
    }
  };

  const examples = [
    'http://paypal-secure-login.xyz/account',
    'https://google.com',
    'http://free-iphone-winner.tk/claim',
  ];

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-title">⬡ URL Scanner</div>
        <div className="page-subtitle">Analyze suspicious links for phishing indicators and malicious content</div>
      </div>

      <div className="card">
        <form onSubmit={handleScan}>
          <div className="input-group" style={{ marginBottom: '16px' }}>
            <label className="input-label">Suspicious URL</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input type="text" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com or paste any URL..." style={{ flex: 1 }} />
              <button type="submit" className="btn btn-primary" disabled={loading || !url.trim()} style={{ whiteSpace: 'nowrap' }}>
                {loading ? <><span className="loading-spinner" /> Scanning...</> : '⬡ Scan URL'}
              </button>
            </div>
          </div>
        </form>

        <div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>TRY EXAMPLES:</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {examples.map(ex => (
              <button key={ex} onClick={() => setUrl(ex)} className="btn btn-outline" style={{ fontSize: '12px', padding: '6px 12px', fontFamily: 'var(--font-mono)' }}>
                {ex.length > 40 ? ex.slice(0, 40) + '...' : ex}
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error" style={{ marginTop: '16px' }}>{error}</div>}
      {result && <AnalysisResult result={result} scoreKey="threat_score" type="threat" />}

      {!result && !loading && (
        <div className="card" style={{ marginTop: '24px', borderStyle: 'dashed', textAlign: 'center', padding: '48px' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px', opacity: 0.3 }}>⬡</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Enter a URL above to begin threat analysis</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '6px' }}>AI will check for fake domains, suspicious patterns, HTTPS status, and more</div>
        </div>
      )}
    </div>
  );
}
