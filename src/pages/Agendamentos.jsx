import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAgendamentosByCliente, cancelarAgendamento, SERVICOS, PROFISSIONAIS } from '../utils/storage';
import { EmptyState, Toast } from '../components/UI';
import BottomNav from '../components/BottomNav';

const ABAS = ['proximo', 'concluido', 'cancelado'];
const LABELS = { proximo: 'Próximos', concluido: 'Concluídos', cancelado: 'Cancelados' };
const BADGES = { proximo: 'badge-green', concluido: 'badge-blue', cancelado: 'badge-red' };
const BADGE_LABELS = { proximo: 'Confirmado', concluido: 'Concluído', cancelado: 'Cancelado' };

export default function Agendamentos() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [aba, setAba] = useState('proximo');
  const [lista, setLista] = useState([]);
  const [toast, setToast] = useState('');

  function carregar() {
    setLista(getAgendamentosByCliente(usuario?.email || ''));
  }

  useEffect(() => { carregar(); }, [usuario]);

  const filtrados = lista.filter(a => a.status === aba);

  function handleCancelar(id) {
    cancelarAgendamento(id);
    carregar();
    setToast('Agendamento cancelado.');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}
      <div className="page-with-nav page-enter">
        <div style={{ padding: '52px 20px 0' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>Meus Agendamentos</h2>

          {/* Abas */}
          <div style={{ display: 'flex', gap: 0, background: 'var(--gray-light)', borderRadius: 'var(--radius)', padding: 4 }}>
            {ABAS.map(a => (
              <button key={a} onClick={() => setAba(a)}
                style={{
                  flex: 1, padding: '9px 4px', border: 'none', cursor: 'pointer',
                  borderRadius: 12, fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.75rem', fontWeight: aba === a ? 600 : 400,
                  background: aba === a ? 'var(--white)' : 'transparent',
                  color: aba === a ? 'var(--text)' : 'var(--text-muted)',
                  boxShadow: aba === a ? 'var(--shadow-sm)' : 'none',
                  transition: 'all 0.2s',
                }}>
                {LABELS[a]}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtrados.length === 0 ? (
            <EmptyState
              icon={aba === 'proximo' ? '📅' : aba === 'concluido' ? '✅' : '❌'}
              title={`Nenhum agendamento ${LABELS[aba].toLowerCase()}`}
              subtitle={aba === 'proximo' ? 'Que tal agendar um serviço agora?' : undefined}
              action={aba === 'proximo' ? (
                <button className="btn btn-primary" onClick={() => navigate('/servicos')}>
                  Ver serviços
                </button>
              ) : undefined}
            />
          ) : (
            filtrados.map(ag => {
              const serv = SERVICOS.find(s => s.id === ag.servicoId);
              const prof = PROFISSIONAIS.find(p => p.id === ag.profissionalId);
              return (
                <div key={ag.id} className="card" style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--lilac-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
                      {serv?.icone}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)' }}>{serv?.nome}</p>
                        <span className={`badge ${BADGES[ag.status]}`}>{BADGE_LABELS[ag.status]}</span>
                      </div>
                      <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 4 }}>👤 {prof?.nome}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>📅 {ag.data} às {ag.hora}</p>
                      <p style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--lilac-dark)', marginTop: 6 }}>R$ {ag.valor}</p>
                    </div>
                  </div>

                  {ag.status === 'proximo' && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                      <button className="btn btn-outline btn-full btn-sm"
                        onClick={() => navigate(`/avaliar/${ag.id}`)}>
                        Reagendar
                      </button>
                      <button className="btn btn-ghost btn-full btn-sm"
                        style={{ color: '#C0392B', border: '1.5px solid #FEE8E8', background: '#FEE8E8' }}
                        onClick={() => handleCancelar(ag.id)}>
                        Cancelar
                      </button>
                    </div>
                  )}
                  {ag.status === 'concluido' && (
                    <button className="btn btn-outline btn-full btn-sm" style={{ marginTop: 12 }}
                      onClick={() => navigate(`/avaliar/${ag.id}`)}>
                      ⭐ Avaliar
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
