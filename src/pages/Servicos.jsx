import { useNavigate, useParams } from 'react-router-dom';
import { SERVICOS, PROFISSIONAIS, AVALIACOES_MOCK } from '../utils/storage';
import { Stars, PageHeader, Avatar } from '../components/UI';
import BottomNav from '../components/BottomNav';

export function ListaServicos() {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page-with-nav page-enter">
        <PageHeader title="Serviços" onBack={() => navigate(-1)} />
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SERVICOS.map(s => (
            <div key={s.id} className="card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
              onClick={() => navigate(`/servico/${s.id}`)}>
              <div style={{ width: 52, height: 52, borderRadius: 15, background: 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
                {s.icone}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{s.nome}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 3 }}>{s.tempo}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  <Stars nota={s.nota} />
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.nota}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
                <p style={{ fontWeight: 700, color: 'var(--pink-dark)', fontSize: '0.95rem' }}>R$ {s.preco}</p>
                <button className="btn btn-primary btn-sm"
                  onClick={e => { e.stopPropagation(); navigate(`/agendar?servicoId=${s.id}`); }}>
                  Agendar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export function DetalheServico() {
  const { id } = useParams();
  const navigate = useNavigate();
  const servico = SERVICOS.find(s => s.id === Number(id));
  const profissionais = PROFISSIONAIS.filter(p => p.servicos.includes(Number(id)));

  if (!servico) return <div style={{ padding: 24 }}>Serviço não encontrado.</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page page-enter">
        {/* Hero */}
        <div style={{
          height: 220,
          background: 'linear-gradient(160deg, var(--pink-light) 0%, var(--accent) 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '5rem', position: 'relative',
        }}>
          {servico.icone}
          <button className="back-btn" onClick={() => navigate(-1)}
            style={{ position: 'absolute', top: 52, left: 20 }}>←</button>
        </div>

        <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)' }}>{servico.nome}</h2>
              <span className="badge badge-lilac" style={{ marginTop: 6 }}>{servico.categoria}</span>
            </div>
            <p style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--pink-dark)' }}>R$ {servico.preco}</p>
          </div>

          <div style={{ display: 'flex', gap: 16 }}>
            <div className="card" style={{ flex: 1, padding: '12px 16px', textAlign: 'center' }}>
              <p style={{ fontSize: '1.1rem' }}>⏱</p>
              <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)', marginTop: 4 }}>{servico.tempo}</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Duração</p>
            </div>
            <div className="card" style={{ flex: 1, padding: '12px 16px', textAlign: 'center' }}>
              <p style={{ fontSize: '1.1rem' }}>⭐</p>
              <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text)', marginTop: 4 }}>{servico.nota}</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Avaliação</p>
            </div>
          </div>

          <div>
            <p className="section-title" style={{ marginBottom: 8 }}>Descrição</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.6 }}>{servico.descricao}</p>
          </div>

          {profissionais.length > 0 && (
            <div>
              <p className="section-title" style={{ marginBottom: 12 }}>Profissionais disponíveis</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {profissionais.map(p => (
                  <div key={p.id} className="card" style={{ padding: '12px 16px', display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer' }}
                    onClick={() => navigate(`/profissional/${p.id}`)}>
                    <Avatar nome={p.nome} size={42} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--text)' }}>{p.nome}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.especialidade}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <span style={{ color: '#FFB800', fontSize: '0.75rem' }}>★</span>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{p.nota}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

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
                  <p className="text-xs" style={{ color: 'var(--gray-dark)', marginTop: 6 }}>{av.data}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: '0 20px 32px' }}>
          <button className="btn btn-primary btn-full"
            onClick={() => navigate(`/agendar?servicoId=${servico.id}`)}>
            Agendar agora
          </button>
        </div>
      </div>
    </div>
  );
}
