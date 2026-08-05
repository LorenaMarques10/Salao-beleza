import { useNavigate, useLocation } from 'react-router-dom';

const TABS = [
  { path: '/', icon: '⊞', label: 'Home' },
  { path: '/buscar', icon: '◎', label: 'Buscar' },
  { path: '/agendamentos', icon: '📅', label: 'Agenda' },
  { path: '/favoritos', icon: '♡', label: 'Favoritos' },
  { path: '/perfil', icon: '◉', label: 'Perfil' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430,
      background: '#fff',
      borderTop: '1px solid #FFE0EA',
      display: 'flex',
      zIndex: 100,
      paddingBottom: 'env(safe-area-inset-bottom)',
      boxShadow: '0 -4px 20px rgba(255,161,186,0.12)',
    }}>
      {TABS.map(tab => {
        const active = pathname === tab.path || (tab.path !== '/' && pathname.startsWith(tab.path));
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            style={{
              flex: 1, border: 'none', background: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '10px 0 8px',
              gap: 3,
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <span style={{
              fontSize: '1.25rem',
              filter: active ? 'none' : 'grayscale(1) opacity(0.45)',
              transition: 'all 0.2s',
              transform: active ? 'scale(1.1)' : 'scale(1)',
            }}>
              {tab.icon}
            </span>
            <span style={{
              fontSize: '0.62rem',
              fontWeight: active ? 600 : 400,
              color: active ? 'var(--pink-dark)' : 'var(--text-muted)',
              transition: 'color 0.2s',
            }}>
              {tab.label}
            </span>
            {active && (
              <span style={{
                position: 'absolute',
                bottom: 0,
                width: 20, height: 3,
                background: 'var(--pink)',
                borderRadius: '2px 2px 0 0',
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}
