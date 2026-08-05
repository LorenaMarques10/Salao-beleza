import { useNavigate } from 'react-router-dom';

export default function Erro({ onRetry }) {
  const navigate = useNavigate();
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 32px', textAlign: 'center', gap: 20,
      background: 'var(--bg)',
    }}>
      <div style={{ fontSize: '4rem' }}>😕</div>
      <div>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>
          Algo deu errado
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6 }}>
          Não conseguimos carregar as informações. Verifique sua conexão e tente novamente.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%' }}>
        <button className="btn btn-primary btn-full" onClick={onRetry || (() => window.location.reload())}>
          Tentar novamente
        </button>
        <button className="btn btn-ghost btn-full" onClick={() => navigate('/')}>
          Voltar para Home
        </button>
      </div>
    </div>
  );
}
