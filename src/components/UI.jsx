import { useEffect, useState } from 'react';

export function Stars({ nota, size = '0.82rem' }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`star ${i <= Math.round(nota) ? 'star-filled' : 'star-empty'}`} style={{ fontSize: size }}>
          {i <= Math.round(nota) ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}

export function Toast({ msg, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);
  return <div className="toast">{msg}</div>;
}

export function Avatar({ nome, size = 44, src }) {
  const initials = nome ? nome.split(' ').map(p => p[0]).slice(0,2).join('').toUpperCase() : '?';
  if (src) return <img src={src} alt={nome} className="avatar" style={{ width: size, height: size }} />;
  return (
    <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {initials}
    </div>
  );
}

export function PageHeader({ title, onBack, action }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '16px 20px 12px',
      background: 'var(--bg)',
    }}>
      {onBack && (
        <button className="back-btn" onClick={onBack}>←</button>
      )}
      <h2 style={{ flex: 1, fontSize: '1rem', fontWeight: 600, color: 'var(--text)' }}>{title}</h2>
      {action}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card" style={{ padding: 16, display: 'flex', gap: 12 }}>
      <div className="skeleton" style={{ width: 56, height: 56, borderRadius: '50%', flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="skeleton" style={{ height: 14, width: '60%' }} />
        <div className="skeleton" style={{ height: 11, width: '40%' }} />
        <div className="skeleton" style={{ height: 11, width: '30%' }} />
      </div>
    </div>
  );
}

export function EmptyState({ icon = '📭', title, subtitle, action }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '60px 32px', gap: 12, textAlign: 'center',
    }}>
      <div style={{ fontSize: '3.5rem', marginBottom: 4 }}>{icon}</div>
      <p style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text)' }}>{title}</p>
      {subtitle && <p className="text-muted" style={{ lineHeight: 1.5 }}>{subtitle}</p>}
      {action}
    </div>
  );
}
