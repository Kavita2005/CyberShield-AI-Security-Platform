import React, { useState } from 'react';
import api from '../services/api';
import AnalysisResult from '../components/AnalysisResult';

const EXAMPLE_PHISHING = `From: security@paypa1.com
Subject: URGENT: Your account has been suspended

Dear Customer,

We have detected unusual activity on your PayPal account. Your account has been temporarily suspended.

Click here to verify your identity: http://paypal-verify-account.xyz/login

You must verify within 24 hours or your account will be permanently closed.

PayPal Security Team`;

const EXAMPLE_LEGIT = `From: newsletter@github.com
Subject: Your GitHub Actions workflow completed

Hi there,

Your workflow "CI/CD Pipeline" completed successfully on the main branch.

View the results at https://github.com/your-repo/actions

GitHub Team`;

export default function EmailAnalyzer() {
  const [content, setContent] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await api.post('/scan/email', { email_content: content });
      setResult(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-title">✉ Email Analyzer</div>
        <div className="page-subtitle">Detect phishing emails, analyze sender authenticity, and identify suspicious patterns</div>
      </div>

      <div className="card">
        <form onSubmit={handleAnalyze}>
          <div className="input-group">
            <label className="input-label">Email Content (paste full email including headers)</label>
            <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Paste the email content here including From, Subject, and body..." style={{ minHeight: '200px' }} />
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button type="submit" className="btn btn-primary" disabled={loading || !content.trim()}>
              {loading ? <><span className="loading-spinner" /> Analyzing...</> : '⬡ Analyze Email'}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setContent(EXAMPLE_PHISHING)}>Load Phishing Example</button>
            <button type="button" className="btn btn-outline" onClick={() => setContent(EXAMPLE_LEGIT)}>Load Legit Example</button>
          </div>
        </form>
      </div>

      {error && <div className="alert alert-error" style={{ marginTop: '16px' }}>{error}</div>}
      {result && <AnalysisResult result={result} scoreKey="scam_probability" type="threat" />}

      {!result && !loading && (
        <div className="card" style={{ marginTop: '24px', borderStyle: 'dashed', textAlign: 'center', padding: '48px' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px', opacity: 0.3 }}>✉</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Paste an email above to check for phishing</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '6px' }}>AI will analyze sender, content patterns, links, and urgency tactics</div>
        </div>
      )}
    </div>
  );
}
