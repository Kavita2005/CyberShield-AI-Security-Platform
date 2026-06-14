import React, { useState } from 'react';
import api from '../services/api';
import AnalysisResult from '../components/AnalysisResult';

const FAKE_JOB = `Company: TechSolutions Pvt Ltd
Position: Data Entry Executive (Work From Home)

We are hiring for immediate openings! Earn Rs.25,000-50,000 per month.

Requirements:
- No experience required
- Age 18+
- Smartphone/laptop required

Job Duties: Typing, data entry, form filling

IMPORTANT: Registration fee of Rs.999 required for training kit. Refundable after joining.

Contact: hr.techsolutions2024@gmail.com | WhatsApp: +91-9XXXXXXXXX`;

const REAL_JOB = `Company: Infosys Limited
Position: Software Engineer - Full Stack (3+ years experience)

We are looking for a passionate Full Stack Developer to join our growing team.

Requirements:
- 3+ years experience in React.js and Node.js
- Strong understanding of REST APIs
- Experience with AWS or Azure
- B.Tech/M.Tech in Computer Science preferred

Responsibilities:
- Design and develop scalable web applications
- Collaborate with cross-functional teams
- Participate in code reviews

Apply at: careers.infosys.com/job/SE-123
Contact: recruitment@infosys.com`;

export default function JobVerifier() {
  const [company, setCompany] = useState('');
  const [description, setDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await api.post('/scan/job', { company_name: company, job_description: description });
      setResult(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const loadExample = (fake) => {
    const ex = fake ? FAKE_JOB : REAL_JOB;
    const lines = ex.split('\n');
    setCompany(lines[0].replace('Company: ', ''));
    setDescription(ex);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-title">⬟ Job Verifier</div>
        <div className="page-subtitle">Identify fake job postings, registration fee scams, and fraudulent recruiters</div>
      </div>

      <div className="card">
        <form onSubmit={handleAnalyze}>
          <div className="input-group">
            <label className="input-label">Company Name (optional)</label>
            <input type="text" value={company} onChange={e => setCompany(e.target.value)} placeholder="e.g. TechCorp Pvt Ltd" />
          </div>
          <div className="input-group">
            <label className="input-label">Job Description / Posting</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Paste the complete job posting here..." style={{ minHeight: '200px' }} />
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary" disabled={loading || !description.trim()}>
              {loading ? <><span className="loading-spinner" /> Verifying...</> : '⬡ Verify Job Post'}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => loadExample(true)}>Load Fake Job Example</button>
            <button type="button" className="btn btn-outline" onClick={() => loadExample(false)}>Load Legit Job Example</button>
          </div>
        </form>
      </div>

      {error && <div className="alert alert-error" style={{ marginTop: '16px' }}>{error}</div>}

      {result && (
        <>
          <AnalysisResult result={result} scoreKey="trust_score" type="trust" />
          <div className="card" style={{ marginTop: '16px' }}>
            <div className="section-title" style={{ marginBottom: '12px' }}>Job Safety Checklist</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                ['No registration fee required', result.trust_score > 60],
                ['Legitimate company email domain', result.trust_score > 70],
                ['Realistic salary expectations', result.trust_score > 65],
                ['Official website mentioned', result.trust_score > 75],
                ['Experience requirements stated', result.trust_score > 55],
                ['Professional job description', result.trust_score > 60],
              ].map(([label, pass], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: pass ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                  <span>{pass ? '✓' : '✗'}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {!result && !loading && (
        <div className="card" style={{ marginTop: '24px', borderStyle: 'dashed', textAlign: 'center', padding: '48px' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px', opacity: 0.3 }}>⬟</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Paste a job posting to verify its authenticity</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '6px' }}>AI detects registration fee scams, fake companies, unrealistic salaries, and more</div>
        </div>
      )}
    </div>
  );
}
