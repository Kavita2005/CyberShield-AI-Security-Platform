import React, { useState } from 'react';
import api from '../services/api';
import AnalysisResult from '../components/AnalysisResult';

const examples = [
  { label: 'SMS Scam', text: 'CONGRATULATIONS! You have won Rs.50,000 in our lucky draw. Call 9XXXXXXXX now to claim. Limited time offer! Do not share with anyone.' },
  { label: 'Bank Fraud', text: 'Your SBI account will be blocked. Update your KYC immediately at http://sbi-kyc-update.xyz or call 1800XXXXXX' },
  { label: 'Job Scam', text: 'Work from home! Earn Rs.15,000/day by liking YouTube videos. No investment. Guaranteed income. WhatsApp: +91XXXXXXXXXX' },
  { label: 'Legit OTP', text: 'Your OTP for login to MyBank is 847291. Valid for 10 minutes. Do not share with anyone. -MyBank' },
];

export default function MessageScanner() {
  const [content, setContent] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await api.post('/scan/message', { message_content: content });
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
        <div className="page-title">◎ Message Scanner</div>
        <div className="page-subtitle">Detect SMS scams, WhatsApp fraud, and social media scam messages</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '24px' }}>
        <div>
          <div className="card">
            <form onSubmit={handleAnalyze}>
              <div className="input-group">
                <label className="input-label">Message Content</label>
                <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Paste SMS, WhatsApp message, or social media DM here..." style={{ minHeight: '160px' }} />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading || !content.trim()}>
                {loading ? <><span className="loading-spinner" /> Analyzing...</> : '⬡ Analyze Message'}
              </button>
            </form>
          </div>
          {error && <div className="alert alert-error" style={{ marginTop: '16px' }}>{error}</div>}
          {result && <AnalysisResult result={result} scoreKey="fraud_score" type="threat" />}
        </div>

        <div>
          <div className="card">
            <div className="section-title" style={{ marginBottom: '12px' }}>Example Messages</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {examples.map((ex, i) => (
                <button key={i} onClick={() => setContent(ex.text)} className="btn btn-outline" style={{ textAlign: 'left', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', padding: '10px 12px', height: 'auto' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--accent-cyan)', textTransform: 'uppercase' }}>{ex.label}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: '1.4', whiteSpace: 'normal' }}>{ex.text.slice(0, 60)}...</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginTop: '16px' }}>
            <div className="section-title" style={{ marginBottom: '10px' }}>Common Red Flags</div>
            {['Lottery or prize claims', 'Urgent action required', 'Suspicious links', 'Request for OTP/PIN', 'Too-good-to-be-true offers', 'Registration fee demands'].map((flag, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--accent-red)', fontSize: '8px' }}>●</span> {flag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
