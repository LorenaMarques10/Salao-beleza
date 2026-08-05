import { useNavigate, useParams } from 'react-router-dom';
import { PROFISSIONAIS, SERVICOS, AVALIACOES_MOCK } from '../utils/storage';
import { useAuth } from '../context/AuthContext';
import { Stars, PageHeader, Avatar } from '../components/UI';
import BottomNav from '../components/BottomNav';

export function ListaProfissionais() {
  const navigate = useNavigate();
  const { favoritos, toggleFav } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page-with-nav page-enter">
        <PageHeader title="Profissionais" onBack={() => navigate(-1)} />
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {PROFISSIONAIS.map(p => (
            <div key={p.id} className="card" style={{ padding: '16px', display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer' }}
              onClick={() => navigate(`/profissional/${p.id}`)}>
              <Avatar nome={p.nome} size={56} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--text)' }}>{p.nome}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{p.especialidade}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                  <Stars nota={p.nota} />
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({p.avaliacoes})</span>
                </div>
              </div>
              <button
                onClick={e => { e.stopPropagation(); toggleFav(p.id); }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.3rem', color: favoritos.includes(p.id) ? '#e74c3c' : 'var(--gray)' }}>
                {favoritos.includes(p.id) ? '♥' : '♡'}
              </button>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export function PerfilProfissional() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favoritos, toggleFav } = useAuth();
  const prof = PROFISSIONAIS.find(p => p.id === Number(id));
  const servicos = SERVICOS.filter(s => prof?.servicos.includes(s.id));
  const isFav = favoritos.includes(Number(id));

  if (!prof) return <div style={{ padding: 24 }}>Profissional não encontrado.</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page page-enter">
        {/* Hero */}
        <div style={{
          background: 'linear-gradient(160deg, var(--pink-light) 0%, var(--cream) 100%)',
          padding: '52px 20px 28px',
          position: 'relative',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <button className="back-btn" onClick={() => navigate(-1)}>←</button>
            <button
              onClick={() => toggleFav(prof.id)}
              style={{ background: 'var(--white)', border: 'none', borderRadius: '50%', width: 40, height: 40, cursor: 'pointer', fontSize: '1.2rem', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isFav ? '#e74c3c' : 'var(--gray-dark)' }}>
              {isFav ? '♥' : '♡'}
            </button>
          </div>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Avatar nome={prof.nome} size={72} />
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)' }}>{prof.nome}</h2>
              <p className="text-sm" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{prof.especialidade}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                <Stars nota={prof.nota} />
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{prof.nota} ({prof.avaliacoes} avaliações)</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <p className="section-title" style={{ marginBottom: 8 }}>Sobre</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6 }}>{prof.bio}</p>
          </div>

          <div>
            <p className="section-title" style={{ marginBottom: 12 }}>Serviços</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {servicos.map(s => (
                <div key={s.id} className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: '1.1rem' }}>{s.icone}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 500, fontSize: '0.86rem', color: 'var(--text)' }}>{s.nome}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.tempo}</p>
                  </div>
                  <p style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--pink-dark)' }}>R$ {s.preco}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-title" style={{ marginBottom: 12 }}>Horários disponíveis</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {prof.horarios.map(h => (
                <span key={h} style={{
                  padding: '7px 14px', borderRadius: 50,
                  background: 'var(--pink-light)', color: 'var(--pink-dark)',
                  fontSize: '0.78rem', fontWeight: 500,
                }}>{h}</span>
              ))}
            </div>
          </div>

          <div>
            <p className="section-title" style={{ marginBottom: 12 }}>Avaliações</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {AVALIACOES_MOCK.map(av => (
                <div key={av.id} className="card" style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <p style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--text)' }}>{av.autor}</p>
                    <Stars nota={av.nota} />
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.5 }}>{av.comentario}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: '0 20px 32px' }}>
          <button className="btn btn-primary btn-full"
            onClick={() => navigate(`/agendar?profissionalId=${prof.id}`)}>
            Agendar com {prof.nome.split(' ')[0]}
          </button>
        </div>
      </div>
    </div>
  );
}
