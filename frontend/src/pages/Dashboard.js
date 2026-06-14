import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const COLORS = ['#00ff88', '#ffd60a', '#ff3b5c', '#a855f7'];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/scan/dashboard')
      .then(res => setData(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', gap: '12px' }}>
      <div className="loading-spinner" style={{ width: '32px', height: '32px' }} />
      <span style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>Loading dashboard...</span>
    </div>
  );

  const stats = data?.stats || {};
  const threatLogs = data?.threatLogs || [];

  const pieData = [
    { name: 'URLs', value: stats.urlScans || 0 },
    { name: 'Emails', value: stats.emailReports || 0 },
    { name: 'Messages', value: stats.messageReports || 0 },
    { name: 'Jobs', value: stats.jobReports || 0 },
  ].filter(d => d.value > 0);

  const barData = [
    { name: 'URL', scans: stats.urlScans || 0 },
    { name: 'Email', scans: stats.emailReports || 0 },
    { name: 'Message', scans: stats.messageReports || 0 },
    { name: 'Job', scans: stats.jobReports || 0 },
  ];

  const severityColor = { low: '#00ff88', medium: '#ffd60a', high: '#ff8c42', critical: '#ff3b5c' };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div>
            <div className="page-title">Threat Intelligence Dashboard</div>
            <div className="page-subtitle">Welcome back, {user?.name} · Real-time security overview</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {[
          { label: 'Total Scans', value: stats.totalScans || 0, icon: '◈', color: '#00e5ff' },
          { label: 'Threats Found', value: stats.threats || 0, icon: '⚠', color: '#ff3b5c' },
          { label: 'URLs Scanned', value: stats.urlScans || 0, icon: '⬡', color: '#a855f7' },
          { label: 'Emails Analyzed', value: stats.emailReports || 0, icon: '✉', color: '#ffd60a' },
        ].map(stat => (
          <div key={stat.label} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="stat-number" style={{ color: stat.color }}>{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
              <span style={{ fontSize: '24px', opacity: 0.4 }}>{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
        <div className="card">
          <div className="section-title" style={{ marginBottom: '20px' }}>Scan Activity by Type</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fill: '#7d8fa3', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7d8fa3', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1e2d45', borderRadius: '8px', color: '#e2e8f0' }} />
              <Bar dataKey="scans" fill="#0ea5e9" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="section-title" style={{ marginBottom: '20px' }}>Scan Distribution</div>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={4}>
                  {pieData.map((entry, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#111827', border: '1px solid #1e2d45', borderRadius: '8px', color: '#e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '200px', color: 'var(--text-muted)', fontSize: '13px' }}>No data yet — run your first scan</div>
          )}
        </div>
      </div>

      {/* Threat Logs */}
      <div className="card">
        <div className="section-title" style={{ marginBottom: '16px' }}>Recent Threat Logs</div>
        {threatLogs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', fontSize: '13px' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>✓</div>
            No threats detected yet. Your environment looks clean.
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Attack Type</th>
                <th>Severity</th>
                <th>Scan Type</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {threatLogs.map(log => (
                <tr key={log.id}>
                  <td>{log.attack_type}</td>
                  <td><span style={{ color: severityColor[log.severity] || '#fff', fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>{log.severity}</span></td>
                  <td style={{ color: 'var(--text-secondary)' }}>{log.scan_type}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{new Date(log.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Quick Actions */}
      <div style={{ marginTop: '24px' }}>
        <div className="section-title" style={{ marginBottom: '16px' }}>Quick Scan</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          {[
            { to: '/scan/url', icon: '⬡', label: 'Scan a URL', desc: 'Check any link for threats' },
            { to: '/scan/email', icon: '✉', label: 'Analyze Email', desc: 'Detect phishing attempts' },
            { to: '/scan/message', icon: '◎', label: 'Check Message', desc: 'Identify scam texts' },
            { to: '/scan/job', icon: '⬟', label: 'Verify Job Post', desc: 'Spot fake job offers' },
          ].map(action => (
            <button key={action.to} className="card" style={{ cursor: 'pointer', text: 'left', background: 'var(--bg-card)', border: 'none', textAlign: 'left' }} onClick={() => navigate(action.to)}>
              <div style={{ fontSize: '24px', marginBottom: '8px', color: 'var(--accent-cyan)' }}>{action.icon}</div>
              <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '4px' }}>{action.label}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{action.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
