import { useNavigate, useParams } from 'react-router-dom';
import { SALOES, PROFISSIONAIS, SERVICOS, AVALIACOES_MOCK } from '../utils/storage';
import { Stars, PageHeader, Avatar } from '../components/UI';
import BottomNav from '../components/BottomNav';

export function ListaSaloes() {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page-with-nav page-enter">
        <div style={{ padding: '52px 20px 16px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)' }}>Salões</h2>
          <p className="text-muted" style={{ fontSize: '0.82rem', marginTop: 4 }}>Encontre o salão ideal perto de você</p>
        </div>
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {SALOES.map(s => (
            <div key={s.id} className="card" style={{ padding: 16, cursor: 'pointer' }}
              onClick={() => navigate(`/salao/${s.id}`)}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', flexShrink: 0 }}>
                  {s.icone}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--text)' }}>{s.nome}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>📍 {s.bairro}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 5 }}>
                    <Stars nota={s.nota} />
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({s.avaliacoes})</span>
                  </div>
                </div>
                <span style={{ color: 'var(--gray-dark)', fontSize: '1rem' }}>›</span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 10 }}>🕐 {s.horario}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export function DetalheSalao() {
  const { id } = useParams();
  const navigate = useNavigate();
  const salao = SALOES.find(s => s.id === Number(id));
  const profissionais = PROFISSIONAIS.filter(p => salao?.profissionais.includes(p.id));
  const servicos = SERVICOS.filter(s => salao?.servicos.includes(s.id));

  if (!salao) return <div style={{ padding: 24 }}>Salão não encontrado.</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page page-enter">
        {/* Hero */}
        <div style={{
          height: 200,
          background: 'linear-gradient(160deg, var(--pink-light) 0%, var(--accent) 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '5rem', position: 'relative',
        }}>
          {salao.icone}
          <button className="back-btn" onClick={() => navigate(-1)}
            style={{ position: 'absolute', top: 52, left: 20 }}>←</button>
        </div>

        <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 22 }}>
          {/* Info */}
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)' }}>{salao.nome}</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 4 }}>📍 {salao.endereco}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
              <Stars nota={salao.nota} />
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{salao.nota} ({salao.avaliacoes} avaliações)</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', lineHeight: 1.6, marginTop: 12 }}>{salao.descricao}</p>
          </div>

          {/* Horário */}
          <div className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '1.1rem' }}>🕐</span>
            <div>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Horário de funcionamento</p>
              <p style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--text)', marginTop: 2 }}>{salao.horario}</p>
            </div>
          </div>

          {/* Serviços */}
          <div>
            <p className="section-title" style={{ marginBottom: 12 }}>Serviços</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {servicos.map(s => (
                <div key={s.id} className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
                  onClick={() => navigate(`/agendar?servicoId=${s.id}&salaoId=${salao.id}`)}>
                  <span style={{ fontSize: '1.2rem' }}>{s.icone}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 500, fontSize: '0.86rem', color: 'var(--text)' }}>{s.nome}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.tempo}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--pink-dark)' }}>R$ {s.preco}</p>
                    <button className="btn btn-primary btn-sm" style={{ marginTop: 4, padding: '5px 10px', fontSize: '0.7rem' }}
                      onClick={e => { e.stopPropagation(); navigate(`/agendar?servicoId=${s.id}&salaoId=${salao.id}`); }}>
                      Agendar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profissionais */}
          {profissionais.length > 0 && (
            <div>
              <p className="section-title" style={{ marginBottom: 12 }}>Profissionais</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {profissionais.map(p => (
                  <div key={p.id} className="card" style={{ padding: '12px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
                    <Avatar nome={p.nome} size={44} />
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

          {/* Avaliações */}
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
            onClick={() => navigate(`/agendar?salaoId=${salao.id}`)}>
            Agendar neste salão
          </button>
        </div>
      </div>
    </div>
  );
}
