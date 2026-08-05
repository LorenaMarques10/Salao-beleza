import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { updateCliente } from '../utils/storage';
import { Avatar, PageHeader, Toast } from '../components/UI';
import BottomNav from '../components/BottomNav';

// ── Perfil ───────────────────────────────────────────────────
export function Perfil() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const MENU = [
    { icon: '👤', label: 'Dados pessoais', path: '/perfil/editar' },
    { icon: '📍', label: 'Endereços', path: null },
    { icon: '⚙️', label: 'Configurações', path: '/perfil/configuracoes' },
    { icon: '🔔', label: 'Notificações', path: '/notificacoes' },
    { icon: '❓', label: 'Ajuda e suporte', path: '/perfil/suporte' },
    { icon: '📋', label: 'Histórico', path: '/historico' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      <div className="page-with-nav page-enter">
        <div style={{ background: 'linear-gradient(160deg, #ffe0ea 0%, var(--bg) 70%)', padding: '52px 20px 28px' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Avatar nome={usuario?.nome} size={64} />
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text)' }}>{usuario?.nome}</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{usuario?.email}</p>
              {usuario?.telefone && <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 1 }}>{usuario?.telefone}</p>}
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/perfil/editar')}>Editar</button>
          </div>
        </div>

        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="card" style={{ overflow: 'hidden' }}>
            {MENU.map((item, i) => (
              <div key={i}>
                {i > 0 && <div className="divider" style={{ margin: '0 16px' }} />}
                <button
                  onClick={() => item.path ? navigate(item.path) : null}
                  style={{
                    width: '100%', background: 'none', border: 'none', cursor: item.path ? 'pointer' : 'default',
                    display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
                    fontFamily: 'Poppins, sans-serif', textAlign: 'left',
                  }}>
                  <span style={{ fontSize: '1.1rem', width: 28, textAlign: 'center' }}>{item.icon}</span>
                  <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 500, color: 'var(--text)' }}>{item.label}</span>
                  {item.path && <span style={{ color: 'var(--gray-dark)', fontSize: '1rem' }}>›</span>}
                </button>
              </div>
            ))}
          </div>

          <button className="btn btn-full" onClick={logout}
            style={{ background: '#FEE8E8', color: '#C0392B', border: 'none', marginTop: 8 }}>
            🚪 Sair da conta
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

// ── Editar Perfil ────────────────────────────────────────────
export function EditarPerfil() {
  const { usuario, atualizarUsuario } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: usuario?.nome || '', email: usuario?.email || '', telefone: usuario?.telefone || '' });
  const [toast, setToast] = useState('');

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); }

  function salvar(e) {
    e.preventDefault();
    updateCliente(usuario.email, form);
    atualizarUsuario(form);
    setToast('Perfil atualizado!');
    setTimeout(() => navigate(-1), 2000);
  }

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}
      <PageHeader title="Editar perfil" onBack={() => navigate(-1)} />
      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <Avatar nome={form.nome} size={80} />
          <button className="btn btn-outline btn-sm">Alterar foto</button>
        </div>
        <form onSubmit={salvar} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="input-group">
            <label>Nome completo</label>
            <input className="input-field" value={form.nome} onChange={e => set('nome', e.target.value)} required />
          </div>
          <div className="input-group">
            <label>E-mail</label>
            <input className="input-field" type="email" value={form.email} onChange={e => set('email', e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Telefone</label>
            <input className="input-field" type="tel" value={form.telefone} onChange={e => set('telefone', e.target.value)} />
          </div>
          <button className="btn btn-primary btn-full" type="submit" style={{ marginTop: 8 }}>
            Salvar alterações
          </button>
        </form>
      </div>
    </div>
  );
}

// ── Configurações ────────────────────────────────────────────
export function Configuracoes() {
  const navigate = useNavigate();
  const { dark, setDark } = useTheme();
  const [notifs, setNotifs] = useState(() => localStorage.getItem('cfg_notifs') !== 'false');
  const [privacidade, setPrivacidade] = useState(() => localStorage.getItem('cfg_privacidade') === 'true');

  useEffect(() => { localStorage.setItem('cfg_notifs', notifs); }, [notifs]);
  useEffect(() => { localStorage.setItem('cfg_privacidade', privacidade); }, [privacidade]);

  const Toggle = ({ on, onToggle }) => (
    <div onClick={onToggle} style={{
      width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
      background: on ? 'var(--pink)' : 'var(--gray)',
      position: 'relative', transition: 'background 0.2s', flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', top: 2, left: on ? 22 : 2,
        width: 20, height: 20, borderRadius: '50%', background: '#fff',
        transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }} />
    </div>
  );

  const items = [
    { icon: '🌙', label: 'Tema escuro', on: dark, onToggle: () => setDark(d => !d) },
    { icon: '🔔', label: 'Notificações push', on: notifs, onToggle: () => setNotifs(n => !n) },
    { icon: '🔒', label: 'Privacidade', on: privacidade, onToggle: () => setPrivacidade(p => !p) },
    { icon: '🌐', label: 'Idioma', value: 'Português' },
    { icon: '🔑', label: 'Segurança', value: 'Alterar senha' },
  ];

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      <PageHeader title="Configurações" onBack={() => navigate(-1)} />
      <div style={{ padding: '0 20px' }}>
        <div className="card" style={{ overflow: 'hidden' }}>
          {items.map((item, i) => (
            <div key={i}>
              {i > 0 && <div className="divider" style={{ margin: '0 16px' }} />}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px' }}>
                <span style={{ fontSize: '1.1rem', width: 28, textAlign: 'center' }}>{item.icon}</span>
                <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 500, color: 'var(--text)' }}>{item.label}</span>
                {item.onToggle
                  ? <Toggle on={item.on} onToggle={item.onToggle} />
                  : <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.value} ›</span>
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Suporte ──────────────────────────────────────────────────
export function Suporte() {
  const navigate = useNavigate();
  const [faqAberto, setFaqAberto] = useState(null);

  const faqs = [
    { q: 'Como cancelar um agendamento?', r: 'Vá em Meus Agendamentos, selecione o agendamento e clique em Cancelar. Cancelamentos gratuitos até 2h antes.' },
    { q: 'Como alterar meus dados?', r: 'Acesse Perfil > Dados pessoais e edite as informações desejadas.' },
    { q: 'Como avaliar um profissional?', r: 'Após o atendimento, vá em Agendamentos > Concluídos e clique em Avaliar.' },
  ];

  const canais = [
    { icon: '💬', label: 'Chat online', desc: 'Resposta em minutos', color: 'var(--pink-light)' },
    { icon: '📱', label: 'WhatsApp', desc: '(11) 99999-0000', color: '#E8F8F0' },
    { icon: '📞', label: 'Telefone', desc: '0800 000 0000', color: '#E3F0FB' },
  ];

  return (
    <div className="page page-enter" style={{ background: 'var(--bg)' }}>
      <PageHeader title="Ajuda e suporte" onBack={() => navigate(-1)} />
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <p className="section-title" style={{ marginBottom: 12 }}>Fale conosco</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {canais.map((c, i) => (
              <div key={i} className="card" style={{ padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'center', cursor: 'pointer' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
                  {c.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>{c.label}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>{c.desc}</p>
                </div>
                <span style={{ color: 'var(--gray-dark)' }}>›</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ paddingBottom: 24 }}>
          <p className="section-title" style={{ marginBottom: 12 }}>Perguntas frequentes</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {faqs.map((f, i) => (
              <div key={i} className="card" style={{ overflow: 'hidden' }}>
                <button onClick={() => setFaqAberto(faqAberto === i ? null : i)}
                  style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', fontFamily: 'Poppins, sans-serif', textAlign: 'left' }}>
                  <span style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--text)', flex: 1, paddingRight: 8 }}>{f.q}</span>
                  <span style={{ color: 'var(--pink-dark)', fontSize: '1rem', transition: 'transform 0.2s', transform: faqAberto === i ? 'rotate(180deg)' : 'none' }}>⌄</span>
                </button>
                {faqAberto === i && (
                  <div style={{ padding: '0 16px 14px' }}>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{f.r}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
