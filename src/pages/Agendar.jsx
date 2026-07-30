import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  PROFISSIONAIS, SERVICOS, HORARIOS,
  isHorarioOcupado, clienteJaAgendouNoDia, saveAgendamento
} from '../utils/storage';
import Header from '../components/Header';
import './Agendar.css';

export default function Agendar() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const hoje = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({ servico: '', profissional: '', data: '' });
  const [horaSel, setHoraSel] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState('');

  const pick = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setHoraSel('');
    setErro('');
  };

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    setHoraSel('');
    setErro('');
  };

  const pronto = form.servico && form.profissional && form.data;

  function handleConfirmar() {
    if (!horaSel) return setErro('Selecione um horário.');
    if (clienteJaAgendouNoDia(usuario.email, form.data))
      return setErro('Você já possui um agendamento neste dia.');
    saveAgendamento({ ...form, hora: horaSel, clienteEmail: usuario.email });
    setSucesso(true);
  }

  if (sucesso) return (
    <div className="page">
      <Header />
      <div className="agendar-sucesso">
        <div className="sucesso-blob">🌸</div>
        <h2>Tudo certo!</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Seu agendamento foi confirmado</p>
        <div className="sucesso-detalhe">
          <p><strong>{form.servico}</strong></p>
          <p><strong>{form.profissional}</strong></p>
          <p>{new Date(`${form.data}T12:00`).toLocaleDateString('pt-BR')} às <strong>{horaSel}</strong></p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/')}>Ver meus agendamentos</button>
      </div>
    </div>
  );

  return (
    <div className="page">
      <Header />
      <div className="agendar-container">
        <button className="btn-back" onClick={() => navigate('/')}>← Voltar</button>
        <h2 className="agendar-title">Novo Agendamento</h2>
        <p className="agendar-subtitle">Escolha o serviço, profissional e data</p>

        <div className="balao-field balao-field--column">
          <div className="balao-field-header">
            <div className="balao-icon balao-icon--text">Serviço</div>
          </div>
          <div className="opcoes-grid">
            {SERVICOS.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => pick('servico', s)}
                className={`opcao-chip ${form.servico === s ? 'opcao-chip--ativo' : ''}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="balao-field balao-field--column">
          <div className="balao-field-header">
            <div className="balao-icon balao-icon--text">Profissional</div>
          </div>
          <div className="opcoes-grid">
            {PROFISSIONAIS.map(p => (
              <button
                key={p}
                type="button"
                onClick={() => pick('profissional', p)}
                className={`opcao-chip ${form.profissional === p ? 'opcao-chip--ativo' : ''}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="balao-field balao-field--column">
          <div className="balao-field-header">
            <div className="balao-icon balao-icon--text">Data</div>
          </div>
          <div className="balao-content">
            <input type="date" min={hoje} value={form.data} onChange={set('data')} />
          </div>
        </div>

        {pronto && (
          <div className="horarios-card">
            <div className="horarios-header">
              <p className="horarios-card-title">Horários disponíveis</p>
            </div>
            <div className="horarios-grid">
              {HORARIOS.map(h => {
                const ocupado = isHorarioOcupado(form.profissional, form.data, h);
                const selecionado = horaSel === h;
                return (
                  <button
                    key={h}
                    disabled={ocupado}
                    onClick={() => { setHoraSel(h); setErro(''); }}
                    className={`hora-btn ${ocupado ? 'ocupado' : 'livre'} ${selecionado ? 'selecionado' : ''}`}
                  >
                    {h}
                  </button>
                );
              })}
            </div>
            <div className="legenda">
              <span className="leg livre">● Livre</span>
              <span className="leg ocupado">● Ocupado</span>
              <span className="leg selecionado">● Selecionado</span>
            </div>
          </div>
        )}

        {erro && <p className="ag-erro">{erro}</p>}

        {pronto && (
          <button className="btn-primary btn-confirmar" onClick={handleConfirmar}>
            Confirmar Agendamento
          </button>
        )}
      </div>
    </div>
  );
}
