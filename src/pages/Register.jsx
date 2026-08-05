import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getClientes, saveCliente } from '../utils/storage';
import { Toast } from '../components/UI';

export default function Register() {
  const [form, setForm] = useState({ nome: '', email: '', telefone: '', senha: '', confirmar: '' });
  const [erro, setErro] = useState('');
  const [toast, setToast] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); setErro(''); }

  async function handleRegister(e) {
    e.preventDefault();
    if (form.senha !== form.confirmar) { setErro('As senhas não coincidem.'); return; }
    if (form.senha.length < 6) { setErro('Senha deve ter ao menos 6 caracteres.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const existe = getClientes().find(c => c.email === form.email);
    if (existe) { setErro('E-mail já cadastrado.'); setLoading(false); return; }
    const novo = { nome: form.nome, email: form.email, telefone: form.telefone, senha: form.senha };
    saveCliente(novo);
    login(novo);
    navigate('/', { replace: true });
  }

  return (
    <div className="page" style={{ background: 'linear-gradient(160deg, #ffe0ea 0%, #fafafa 60%)' }}>
      {toast && <Toast msg={toast} onDone={() => setToast('')} />}

      <div style={{ padding: '48px 28px 40px', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div>
          <Link to="/login" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem' }}>
            ← Voltar
          </Link>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--text)', marginTop: 16 }}>Criar conta</h1>
          <p className="text-muted" style={{ marginTop: 4 }}>Preencha seus dados para começar</p>
        </div>

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="input-group">
            <label>Nome completo</label>
            <input className="input-field" placeholder="Seu nome" value={form.nome}
              onChange={e => set('nome', e.target.value)} required />
          </div>
          <div className="input-group">
            <label>E-mail</label>
            <input className="input-field" type="email" placeholder="seu@email.com" value={form.email}
              onChange={e => set('email', e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Telefone</label>
            <input className="input-field" type="tel" placeholder="(11) 99999-9999" value={form.telefone}
              onChange={e => set('telefone', e.target.value)} />
          </div>
          <div className="input-group">
            <label>Senha</label>
            <input className="input-field" type="password" placeholder="Mínimo 6 caracteres" value={form.senha}
              onChange={e => set('senha', e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Confirmar senha</label>
            <input className="input-field" type="password" placeholder="Repita a senha" value={form.confirmar}
              onChange={e => set('confirmar', e.target.value)} required />
          </div>

          {erro && (
            <p style={{ color: '#C0392B', fontSize: '0.8rem', background: '#FEE8E8', padding: '10px 14px', borderRadius: 10 }}>
              {erro}
            </p>
          )}

          <button className="btn btn-primary btn-full" type="submit" disabled={loading} style={{ marginTop: 4 }}>
            {loading ? 'Criando conta...' : 'Criar conta'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Já tem conta?{' '}
          <Link to="/login" style={{ color: 'var(--pink-dark)', fontWeight: 600, textDecoration: 'none' }}>
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
