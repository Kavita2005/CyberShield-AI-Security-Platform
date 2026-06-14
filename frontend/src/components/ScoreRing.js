import React from 'react';

export default function ScoreRing({ score, type = 'threat', size = 120 }) {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const displayScore = type === 'trust' ? score : score;
  const progress = (displayScore / 100) * circumference;
  const remaining = circumference - progress;

  const getColor = () => {
    if (type === 'trust') {
      if (score >= 70) return '#00ff88';
      if (score >= 40) return '#ffd60a';
      return '#ff3b5c';
    } else {
      if (score <= 30) return '#00ff88';
      if (score <= 60) return '#ffd60a';
      return '#ff3b5c';
    }
  };

  const color = getColor();

  return (
    <div className="score-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
        <circle
          cx={size/2} cy={size/2} r={radius}
          fill="none" stroke={color} strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${remaining}`}
          style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: 'all 0.8s ease' }}
        />
      </svg>
      <div className="score-value">
        <span className="score-number" style={{ color, fontSize: size > 100 ? '28px' : '20px' }}>{Math.round(score)}</span>
        <span className="score-label" style={{ fontSize: size > 100 ? '10px' : '9px' }}>{type === 'trust' ? 'trust' : 'threat'}</span>
      </div>
    </div>
  );
}
