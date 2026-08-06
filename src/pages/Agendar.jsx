import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SERVICOS, PROFISSIONAIS, SALOES, HORARIOS_DISPONIVEIS, saveAgendamento } from '../utils/storage';
import { PageHeader, Toast } from '../components/UI';

// ── Helpers ──────────────────────────────────────────────────
function getDiasDoMes(ano, mes) {
  const dias = [];
  const primeiro = new Date(ano, mes, 1).getDay();
  const total = new Date(ano, mes + 1, 0).getDate();
  for (let i = 0; i < primeiro; i++) dias.push(null);
  for (let d = 1; d <= total; d++) dias.push(d);
  return dias;
}
const MESES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DIAS_SEMANA = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

// ── Escolha de Data ──────────────────────────────────────────
export function EscolhaData() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const hoje = new Date();
  const [ano, setAno] = useState(hoje.getFullYear());
  const [mes, setMes] = useState(hoje.getMonth());
  const [diaSel, setDiaSel] = useState(null);

  const dias = getDiasDoMes(ano, mes);
  const servicoId = params.get('servicoId');
  const profissionalId = params.get('profissionalId');
  const salaoId = params.get('salaoId');

  function isPast(dia) {
    if (!dia) return true;
    const d = new Date(ano, mes, dia);
    d.setHours(0,0,0,0);
    const h = new Date(); h.setHours(0,0,0,0);
    return d < h;
  }

  function navMes(dir) {
    let nm = mes + dir, na = ano;
    if (nm < 0) { nm = 11; na--; }
    if (nm > 11) { nm = 0; na++; }
    setMes(nm); setAno(na); setDiaSel(null);
  }

  function avancar() {
    const data = `${ano}-${String(mes+1).padStart(2,'0')}-${String(diaSel).padStart(2,'0')}`;
    const q = new URLSearchParams({
      data,
      ...(servicoId && { servicoId }),
      ...(profissionalId && { profissionalId }),
      ...(salaoId && { salaoId }),
    });
    navigate(`/agendar/horario?${q}`);
  }

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      <PageHeader title="Escolha a data" onBack={() => navigate(-1)} />

      <div style={{ padding: '0 20px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <button onClick={() => navMes(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'var(--text-muted)' }}>‹</button>
            <p style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text)' }}>{MESES[mes]} {ano}</p>
            <button onClick={() => navMes(1)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: 'var(--text-muted)' }}>›</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
            {DIAS_SEMANA.map(d => (
              <div key={d} style={{ textAlign: 'center', fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', padding: '4px 0' }}>{d}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {dias.map((dia, i) => {
              const past = isPast(dia);
              const sel = dia === diaSel;
              return (
                <button key={i} disabled={!dia || past}
                  onClick={() => setDiaSel(dia)}
                  style={{
                    height: 38, borderRadius: 10, border: 'none', cursor: dia && !past ? 'pointer' : 'default',
                    background: sel ? 'var(--pink)' : 'transparent',
                    color: !dia ? 'transparent' : past ? 'var(--gray)' : sel ? '#fff' : 'var(--text)',
                    fontWeight: sel ? 700 : 400,
                    fontSize: '0.84rem',
                    fontFamily: 'Poppins, sans-serif',
                    transition: 'all 0.15s',
                  }}>
                  {dia || ''}
                </button>
              );
            })}
          </div>
        </div>

        {diaSel && (
          <div style={{ background: 'var(--pink-light)', borderRadius: 'var(--radius)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span>📅</span>
            <p style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--pink-dark)' }}>
              {diaSel} de {MESES[mes]} de {ano}
            </p>
          </div>
        )}

        <button className="btn btn-primary btn-full" disabled={!diaSel} onClick={avancar}
          style={{ opacity: diaSel ? 1 : 0.5 }}>
          Continuar
        </button>
      </div>
    </div>
  );
}

// ── Escolha de Horário ───────────────────────────────────────
export function EscolhaHorario() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [horaSel, setHoraSel] = useState(null);
  const data = params.get('data');
  const servicoId = params.get('servicoId');
  const profissionalId = params.get('profissionalId');
  const salaoId = params.get('salaoId');

  function avancar() {
    const q = new URLSearchParams({
      data, hora: horaSel,
      ...(servicoId && { servicoId }),
      ...(profissionalId && { profissionalId }),
      ...(salaoId && { salaoId }),
    });
    navigate(`/agendar/confirmar?${q}`);
  }

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      <PageHeader title="Escolha o horário" onBack={() => navigate(-1)} />

      <div style={{ padding: '0 20px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ background: 'var(--pink-light)', borderRadius: 'var(--radius)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span>📅</span>
          <p style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--pink-dark)' }}>{data}</p>
        </div>

        <div>
          <p className="section-title" style={{ marginBottom: 14 }}>Horários disponíveis</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {HORARIOS_DISPONIVEIS.map(h => {
              const sel = h === horaSel;
              return (
                <button key={h} onClick={() => setHoraSel(h)}
                  style={{
                    padding: '12px 8px', borderRadius: 'var(--radius)',
                    border: sel ? 'none' : '1.5px solid var(--gray)',
                    background: sel ? 'var(--pink)' : 'var(--white)',
                    color: sel ? '#fff' : 'var(--text)',
                    fontWeight: sel ? 600 : 400,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    fontFamily: 'Poppins, sans-serif',
                    transition: 'all 0.15s',
                    boxShadow: sel ? '0 4px 12px rgba(255,161,186,0.4)' : 'none',
                  }}>
                  {h}
                </button>
              );
            })}
          </div>
        </div>

        <button className="btn btn-primary btn-full" disabled={!horaSel} onClick={avancar}
          style={{ opacity: horaSel ? 1 : 0.5 }}>
          Continuar
        </button>
      </div>
    </div>
  );
}

// ── Confirmação ──────────────────────────────────────────────
export function Confirmacao() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { usuario } = useAuth();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const servicoId = Number(params.get('servicoId'));
  const profissionalId = Number(params.get('profissionalId'));
  const salaoId = Number(params.get('salaoId'));
  const data = params.get('data');
  const hora = params.get('hora');

  const servico = SERVICOS.find(s => s.id === servicoId) || SERVICOS[0];
  const profissional = PROFISSIONAIS.find(p => p.id === profissionalId) || PROFISSIONAIS[0];
  const salao = SALOES.find(s => s.id === salaoId);

  async function confirmar() {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    saveAgendamento({
      clienteEmail: usuario.email,
      servicoId: servico.id,
      profissionalId: profissional.id,
      salaoId: salao?.id,
      data, hora,
      status: 'proximo',
      valor: servico.preco,
    });
    navigate('/agendar/sucesso', { replace: true });
  }

  const MESES_PT = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  const [, mesN, diaS] = (data || '').split('-');
  const dataFmt = data ? `${diaS} de ${MESES_PT[Number(mesN)-1]}` : '';

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}
      <PageHeader title="Confirmar agendamento" onBack={() => navigate(-1)} />

      <div style={{ padding: '0 20px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ padding: '20px' }}>
          <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text)', marginBottom: 16 }}>Resumo</p>

          {[
            ...(salao ? [{ label: 'Salão', value: salao.nome, icon: salao.icone }] : []),
            { label: 'Serviço', value: servico.nome, icon: servico.icone },
            { label: 'Profissional', value: profissional.nome, icon: '👤' },
            { label: 'Data', value: dataFmt, icon: '📅' },
            { label: 'Horário', value: hora, icon: '⏰' },
            { label: 'Valor', value: `R$ ${servico.preco}`, icon: '💰' },
          ].map((item, i) => (
            <div key={i}>
              {i > 0 && <div className="divider" style={{ margin: '12px 0' }} />}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: '1.1rem', width: 28, textAlign: 'center' }}>{item.icon}</span>
                <div style={{ flex: 1 }}>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                  <p style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--text)', marginTop: 1 }}>{item.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: '14px 16px', background: 'var(--pink-light)' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--pink-dark)', lineHeight: 1.5 }}>
            ℹ️ Cancelamentos gratuitos até 2h antes do horário agendado.
          </p>
        </div>

        <button className="btn btn-primary btn-full" onClick={confirmar} disabled={loading}>
          {loading ? 'Confirmando...' : 'Confirmar agendamento'}
        </button>
        <button className="btn btn-ghost btn-full" onClick={() => navigate(-1)}>Voltar</button>
      </div>
    </div>
  );
}

// ── Sucesso ──────────────────────────────────────────────────
export function AgendamentoSucesso() {
  const navigate = useNavigate();
  return (
    <div className="page page-enter" style={{
      background: 'linear-gradient(160deg, #ffe0ea 0%, #fafafa 60%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '40px 32px', textAlign: 'center', gap: 24,
    }}>
      <div style={{
        width: 100, height: 100, borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--green), #7dd3b0)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '2.8rem',
        boxShadow: '0 8px 32px rgba(168,230,207,0.5)',
        animation: 'fadeSlide 0.5s ease',
      }}>✓</div>

      <div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>
          Horário reservado!
        </h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.9rem' }}>
          Seu horário foi reservado com sucesso. Você receberá uma confirmação em breve.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', marginTop: 8 }}>
        <button className="btn btn-primary btn-full" onClick={() => navigate('/agendamentos')}>
          Ver meus agendamentos
        </button>
        <button className="btn btn-outline btn-full" onClick={() => navigate('/')}>
          Voltar para Home
        </button>
      </div>
    </div>
  );
}
