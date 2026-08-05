import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PROFISSIONAIS, NOTIFICACOES_MOCK, SERVICOS, getAgendamentos } from '../utils/storage';
import { Stars, Avatar, EmptyState, PageHeader, Toast } from '../components/UI';
import BottomNav from '../components/BottomNav';

// ── Favoritos ────────────────────────────────────────────────
export function Favoritos() {
  const { favoritos, toggleFav } = useAuth();
  const navigate = useNavigate();
  const lista = PROFISSIONAIS.filter(p => favoritos.includes(p.id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page-with-nav page-enter">
        <div style={{ padding: '52px 20px 16px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)' }}>Favoritos</h2>
        </div>
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {lista.length === 0 ? (
            <EmptyState
              icon="♡"
              title="Nenhum favorito ainda"
              subtitle="Adicione profissionais aos favoritos para encontrá-los rapidamente."
              action={<button className="btn btn-primary" onClick={() => navigate('/profissionais')}>Ver profissionais</button>}
            />
          ) : (
            lista.map(p => (
              <div key={p.id} className="card" style={{ padding: '16px', display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer' }}
                onClick={() => navigate(`/profissional/${p.id}`)}>
                <Avatar nome={p.nome} size={52} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{p.nome}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{p.especialidade}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 5 }}>
                    <Stars nota={p.nota} />
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>({p.avaliacoes})</span>
                  </div>
                </div>
                <button onClick={e => { e.stopPropagation(); toggleFav(p.id); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.3rem', color: '#e74c3c' }}>♥</button>
              </div>
            ))
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

// ── Notificações ─────────────────────────────────────────────
const NOTIF_ICONS = { confirmacao: '✅', lembrete: '⏰', promocao: '🎉', cancelamento: '❌' };
const NOTIF_COLORS = { confirmacao: 'badge-green', lembrete: 'badge-blue', promocao: 'badge-orange', cancelamento: 'badge-red' };

export function Notificacoes() {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState(NOTIFICACOES_MOCK);

  function marcarLida(id) {
    setNotifs(n => n.map(x => x.id === id ? { ...x, lida: true } : x));
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page page-enter">
        <PageHeader title="Notificações" onBack={() => navigate(-1)} />
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {notifs.map(n => (
            <div key={n.id} className="card" style={{ padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'flex-start', opacity: n.lida ? 0.7 : 1, cursor: 'pointer' }}
              onClick={() => marcarLida(n.id)}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0 }}>
                {NOTIF_ICONS[n.tipo]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--text)' }}>{n.titulo}</p>
                  {!n.lida && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--pink)', flexShrink: 0 }} />}
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{n.msg}</p>
                <p className="text-xs" style={{ color: 'var(--gray-dark)', marginTop: 4 }}>{n.tempo} atrás</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Avaliação ────────────────────────────────────────────────
export function Avaliacao() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [nota, setNota] = useState(0);
  const [hover, setHover] = useState(0);
  const [comentario, setComentario] = useState('');
  const [toast, setToast] = useState('');

  function enviar() {
    if (!nota) return;
    setToast('Avaliação enviada! Obrigado 🙏');
    setTimeout(() => navigate(-1), 2600);
  }

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}
      <PageHeader title="Avaliar serviço" onBack={() => navigate(-1)} />

      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '2.5rem', marginBottom: 12 }}>⭐</p>
          <p style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text)' }}>Como foi sua experiência?</p>
          <p className="text-muted" style={{ marginTop: 4 }}>Sua avaliação ajuda outros clientes</p>
        </div>

        {/* Estrelas */}
        <div style={{ display: 'flex', gap: 12 }}>
          {[1,2,3,4,5].map(i => (
            <button key={i}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setNota(i)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '2.2rem', transition: 'transform 0.15s', transform: (hover || nota) >= i ? 'scale(1.15)' : 'scale(1)' }}>
              <span style={{ color: (hover || nota) >= i ? '#FFB800' : 'var(--gray)' }}>★</span>
            </button>
          ))}
        </div>

        {nota > 0 && (
          <p style={{ fontWeight: 600, color: 'var(--pink-dark)', fontSize: '0.9rem' }}>
            {['', 'Ruim', 'Regular', 'Bom', 'Ótimo', 'Excelente!'][nota]}
          </p>
        )}

        <div className="input-group" style={{ width: '100%' }}>
          <label>Comentário (opcional)</label>
          <textarea className="input-field" rows={4} placeholder="Conte como foi o atendimento..."
            value={comentario} onChange={e => setComentario(e.target.value)}
            style={{ resize: 'none', lineHeight: 1.6 }} />
        </div>

        <button className="btn btn-primary btn-full" onClick={enviar} disabled={!nota}
          style={{ opacity: nota ? 1 : 0.5 }}>
          Enviar avaliação
        </button>
      </div>
    </div>
  );
}

// ── Histórico ────────────────────────────────────────────────
export function Historico() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const todos = getAgendamentos().filter(a => a.clienteEmail === usuario?.email && a.status === 'concluido');

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      <PageHeader title="Histórico" onBack={() => navigate(-1)} />
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {todos.length === 0 ? (
          <EmptyState icon="📋" title="Nenhum histórico" subtitle="Seus atendimentos concluídos aparecerão aqui." />
        ) : (
          todos.map(ag => {
            const serv = SERVICOS.find(s => s.id === ag.servicoId);
            const prof = PROFISSIONAIS.find(p => p.id === ag.profissionalId);
            return (
              <div key={ag.id} className="card" style={{ padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                  {serv?.icone}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.86rem', color: 'var(--text)' }}>{serv?.nome}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{prof?.nome} · {ag.data}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--pink-dark)' }}>R$ {ag.valor}</p>
                  <span className="badge badge-blue" style={{ marginTop: 4 }}>Concluído</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
