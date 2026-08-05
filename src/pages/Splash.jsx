import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Splash() {
  const navigate = useNavigate();
  const { usuario } = useAuth();

  useEffect(() => {
    const t = setTimeout(() => {
      const visto = localStorage.getItem('onboarding_done');
      if (visto) navigate(usuario ? '/' : '/login', { replace: true });
      else navigate('/onboarding', { replace: true });
    }, 2200);
    return () => clearTimeout(t);
  }, [navigate, usuario]);

  return (
    <div style={{
      flex: 1,
      background: 'linear-gradient(160deg, #ffe0ea 0%, #ffffff 50%, #ffd6e0 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 24,
    }}>
      {/* Logo */}
      <div style={{ textAlign: 'center', animation: 'fadeSlide 0.6s ease' }}>
        <div style={{
          width: 80, height: 80, borderRadius: 24,
          background: 'linear-gradient(135deg, var(--pink), var(--pink-dark))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 16px',
          boxShadow: '0 8px 32px rgba(255,161,186,0.5)',
        }}>
          <span style={{ fontSize: '2rem' }}>⏱</span>
        </div>
        <h1 style={{
          fontSize: '2rem', fontWeight: 700, color: 'var(--text)',
          letterSpacing: '-0.5px',
        }}>
          Time<span style={{ color: 'var(--pink-dark)' }}>Right</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>
          Seu salão, no seu tempo
        </p>
      </div>

      {/* Loading dots */}
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 8, height: 8, borderRadius: '50%',
            background: 'var(--pink)',
            animation: `bounce 1.2s ease ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
