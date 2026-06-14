import React from 'react';
import ScoreRing from './ScoreRing';

export default function AnalysisResult({ result, scoreKey = 'threat_score', type = 'threat' }) {
  if (!result) return null;

  const score = result[scoreKey] ?? result.threat_score ?? result.scam_probability ?? result.fraud_score ?? result.trust_score ?? 0;
  const flags = result.indicators || result.red_flags || [];
  const status = result.result;

  return (
    <div className="result-section">
      <div className="result-header">
        <span className="result-title">⬡ Analysis Complete</span>
        <span className={`badge badge-${status}`}>{status}</span>
      </div>

      <div className="result-grid">
        <ScoreRing score={score} type={type} size={120} />
        <div>
          <div className="section-title" style={{ marginBottom: '8px' }}>AI Summary</div>
          <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '16px' }}>{result.summary}</p>
          <div style={{ padding: '12px 16px', background: 'rgba(0,229,255,0.06)', border: '1px solid rgba(0,229,255,0.15)', borderRadius: '8px', fontSize: '13px' }}>
            <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: '700', letterSpacing: '0.8px' }}>RECOMMENDATION</span>
            <p style={{ marginTop: '6px', color: 'var(--text-primary)', lineHeight: '1.5' }}>{result.recommendation}</p>
          </div>
        </div>
      </div>

      {flags.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <div className="section-title">⚠ Detected Indicators</div>
          {flags.map((flag, i) => (
            <div key={i} className="threat-item">
              <div className="threat-dot" />
              {flag}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
