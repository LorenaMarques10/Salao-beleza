import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getClientes } from '../utils/storage';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', senha: '' });
  const [erro, setErro] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const clientes = getClientes();
    const cliente = clientes.find(c => c.email === form.email && c.senha === form.senha);
    if (!cliente) return setErro('E-mail ou senha inválidos.');
    login(cliente);
    navigate('/');
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🌹</div>
        <h1 className="auth-title">TimeRight</h1>
        <p className="auth-sub">Entre na sua conta</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email" placeholder="E-mail" required
            value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password" placeholder="Senha" required
            value={form.senha} onChange={e => setForm({ ...form, senha: e.target.value })}
          />
          {erro && <p className="auth-erro">{erro}</p>}
          <button type="submit" className="btn-primary">Entrar</button>
        </form>
        <p className="auth-link">Não tem conta? <Link to="/register">Cadastre-se</Link></p>
      </div>
    </div>
  );
}
