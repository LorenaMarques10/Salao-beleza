import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getClientes } from '../utils/storage';
import { Toast } from '../components/UI';

export default function Login() {
  const [form, setForm] = useState({ email: '', senha: '' });
  const [erro, setErro] = useState('');
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); setErro(''); }

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const clientes = getClientes();
    const user = clientes.find(c => c.email === form.email && c.senha === form.senha);
    if (user) { login(user); navigate('/', { replace: true }); }
    else { setErro('E-mail ou senha incorretos.'); setLoading(false); }
  }

  function loginDemo() {
    setForm({ email: 'demo@demo.com', senha: '123456' });
    setToast('Credenciais demo preenchidas!');
  }

  return (
    <div className="page" style={{ background: 'linear-gradient(160deg, #ffe0ea 0%, #fafafa 60%)' }}>
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}

      <div style={{ padding: '60px 28px 40px', display: 'flex', flexDirection: 'column', gap: 32 }}>
        {/* Header */}
        <div>
          <div style={{
            width: 52, height: 52, borderRadius: 16,
            background: 'linear-gradient(135deg, var(--pink), var(--pink-dark))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 20, fontSize: '1.4rem',
            boxShadow: '0 4px 16px rgba(255,161,186,0.4)',
          }}>⏱</div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--text)' }}>Bem-vindo!</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>Entre na sua conta para continuar</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="input-group">
            <label>E-mail</label>
            <input className="input-field" type="email" placeholder="seu@email.com"
              value={form.email} onChange={e => set('email', e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Senha</label>
            <input className="input-field" type="password" placeholder="••••••••"
              value={form.senha} onChange={e => set('senha', e.target.value)} required />
          </div>

          {erro && (
            <p style={{ color: '#C0392B', fontSize: '0.8rem', background: '#FEE8E8', padding: '10px 14px', borderRadius: 10 }}>
              {erro}
            </p>
          )}

          <div style={{ textAlign: 'right' }}>
            <button type="button" className="btn btn-ghost" style={{ fontSize: '0.8rem', padding: '4px 0', color: 'var(--pink-dark)' }}>
              Esqueci minha senha
            </button>
          </div>

          <button className="btn btn-primary btn-full" type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="divider" style={{ flex: 1 }} />
          <span className="text-muted" style={{ fontSize: '0.75rem' }}>ou continue com</span>
          <div className="divider" style={{ flex: 1 }} />
        </div>

        {/* Social */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-outline btn-full" onClick={loginDemo}>
            <span>G</span> Google
          </button>
          <button className="btn btn-outline btn-full">
            <span>🍎</span> Apple
          </button>
        </div>

        {/* Register */}
        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Não tem conta?{' '}
          <Link to="/register" style={{ color: 'var(--pink-dark)', fontWeight: 600, textDecoration: 'none' }}>
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  );
}
