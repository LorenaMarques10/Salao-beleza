import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CATEGORIAS, SERVICOS, PROFISSIONAIS, getAgendamentosByCliente } from '../utils/storage';
import { Stars, Avatar, SkeletonCard } from '../components/UI';
import BottomNav from '../components/BottomNav';

export default function Home() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [catAtiva, setCatAtiva] = useState('todos');
  const [loading, setLoading] = useState(true);
  const [proximos, setProximos] = useState([]);

  const hora = new Date().getHours();
  const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
  const primeiroNome = usuario?.nome?.split(' ')[0] || 'você';

  useEffect(() => {
    setTimeout(() => {
      const ags = getAgendamentosByCliente(usuario?.email || '').filter(a => a.status === 'proximo');
      setProximos(ags.slice(0, 2));
      setLoading(false);
    }, 800);
  }, [usuario]);

  const servicosFiltrados = catAtiva === 'todos'
    ? SERVICOS.slice(0, 6)
    : SERVICOS.filter(s => s.categoria === catAtiva).slice(0, 6);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page-with-nav page-enter">
        {/* Header */}
        <div style={{
          background: 'linear-gradient(160deg, #ffe0ea 0%, var(--bg) 70%)',
          padding: '52px 20px 24px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <p className="text-muted" style={{ fontSize: '0.8rem' }}>{saudacao},</p>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)' }}>{primeiroNome} 👋</h2>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <button
                onClick={() => navigate('/notificacoes')}
                style={{ background: 'var(--white)', border: 'none', borderRadius: '50%', width: 40, height: 40, cursor: 'pointer', fontSize: '1.1rem', boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >🔔</button>
              <Avatar nome={usuario?.nome} size={40} />
            </div>
          </div>

          {/* Search */}
          <div className="search-bar" onClick={() => navigate('/buscar')} style={{ cursor: 'pointer' }}>
            <span style={{ color: 'var(--gray-dark)' }}>🔍</span>
            <span style={{ color: 'var(--gray-dark)', fontSize: '0.86rem' }}>Buscar serviços ou profissionais...</span>
          </div>
        </div>

        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Categorias */}
          <div>
            <div className="h-scroll" style={{ paddingTop: 4 }}>
              {CATEGORIAS.map(c => (
                <button key={c.id} className={`chip ${catAtiva === c.id ? 'chip-active' : 'chip-inactive'}`}
                  onClick={() => setCatAtiva(c.id)}>
                  {c.icone} {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Banner */}
          <div style={{
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, var(--pink) 0%, var(--accent) 100%)',
            padding: '20px 22px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            boxShadow: '0 4px 20px rgba(255,161,186,0.35)',
          }}>
            <div>
              <p style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>20% OFF</p>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.78rem', marginTop: 2 }}>
                Em coloração esta semana
              </p>
              <button className="btn" onClick={() => navigate('/servicos')}
                style={{ background: '#fff', color: 'var(--pink-dark)', padding: '7px 14px', fontSize: '0.75rem', marginTop: 10, borderRadius: 50 }}>
                Ver oferta
              </button>
            </div>
            <span style={{ fontSize: '3rem' }}>🎨</span>
          </div>

          {/* Profissionais em destaque */}
          <div>
            <div className="section-header">
              <span className="section-title">Profissionais</span>
              <button onClick={() => navigate('/profissionais')}>Ver todos</button>
            </div>
            {loading ? (
              <div className="h-scroll">
                {[1,2,3].map(i => <div key={i} className="skeleton" style={{ width: 130, height: 160, borderRadius: 'var(--radius-lg)', flexShrink: 0 }} />)}
              </div>
            ) : (
              <div className="h-scroll">
                {PROFISSIONAIS.map(p => (
                  <div key={p.id} className="card" style={{ padding: 16, width: 140, flexShrink: 0, cursor: 'pointer', textAlign: 'center' }}
                    onClick={() => navigate(`/profissional/${p.id}`)}>
                    <Avatar nome={p.nome} size={52} />
                    <p style={{ fontWeight: 600, fontSize: '0.82rem', marginTop: 10, color: 'var(--text)' }}>{p.nome.split(' ')[0]}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{p.especialidade.split(' ')[0]}</p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: 6 }}>
                      <span style={{ color: '#FFB800', fontSize: '0.75rem' }}>★</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text)' }}>{p.nota}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Serviços populares */}
          <div>
            <div className="section-header">
              <span className="section-title">Serviços populares</span>
              <button onClick={() => navigate('/servicos')}>Ver todos</button>
            </div>
            {loading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <SkeletonCard /><SkeletonCard />
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {servicosFiltrados.map(s => (
                  <div key={s.id} className="card" style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
                    onClick={() => navigate(`/servico/${s.id}`)}>
                    <div style={{
                      width: 48, height: 48, borderRadius: 14,
                      background: 'var(--pink-light)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.3rem', flexShrink: 0,
                    }}>{s.icone}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{s.nome}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{s.tempo} · ⭐ {s.nota}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--pink-dark)' }}>R$ {s.preco}</p>
                      <button className="btn btn-primary btn-sm" style={{ marginTop: 6, padding: '6px 12px', fontSize: '0.72rem' }}
                        onClick={e => { e.stopPropagation(); navigate(`/agendar?servicoId=${s.id}`); }}>
                        Agendar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Próximos agendamentos */}
          {proximos.length > 0 && (
            <div style={{ marginBottom: 8 }}>
              <div className="section-header">
                <span className="section-title">Próximos agendamentos</span>
                <button onClick={() => navigate('/agendamentos')}>Ver todos</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {proximos.map(ag => {
                  const serv = SERVICOS.find(s => s.id === ag.servicoId);
                  const prof = PROFISSIONAIS.find(p => p.id === ag.profissionalId);
                  return (
                    <div key={ag.id} className="card" style={{ padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'center' }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                        {serv?.icone}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--text)' }}>{serv?.nome}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{prof?.nome} · {ag.data} às {ag.hora}</p>
                      </div>
                      <span className="badge badge-green">Confirmado</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
