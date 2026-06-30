import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getClientes, saveCliente } from '../utils/storage';
import './Login.css';
import './Register.css';

export default function Register() {
  const [form, setForm] = useState({ nome: '', email: '', telefone: '', senha: '' });
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const clientes = getClientes();
    if (clientes.find(c => c.email === form.email)) return setErro('E-mail já cadastrado.');
    if (form.senha.length < 6) return setErro('Senha deve ter mínimo 6 caracteres.');
    saveCliente(form);
    navigate('/login');
  }

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">🌸</div>
        <h1 className="auth-title">Criar Conta</h1>
        <p className="auth-sub">Cadastre-se para agendar</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input type="text" placeholder="Nome completo" required value={form.nome} onChange={set('nome')} />
          <input type="email" placeholder="E-mail" required value={form.email} onChange={set('email')} />
          <input type="tel" placeholder="Telefone" required value={form.telefone} onChange={set('telefone')} />
          <input type="password" placeholder="Senha (mín. 6 caracteres)" required value={form.senha} onChange={set('senha')} />
          {erro && <p className="auth-erro">{erro}</p>}
          <button type="submit" className="btn-primary">Cadastrar</button>
        </form>
        <p className="auth-link">Já tem conta? <Link to="/login">Entrar</Link></p>
      </div>
    </div>
  );
}
