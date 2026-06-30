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
        <div className="sucesso-icon">🌸</div>
        <h2>Agendado!</h2>
        <p><strong>{form.servico}</strong> com <strong>{form.profissional}</strong></p>
        <p>{new Date(`${form.data}T12:00`).toLocaleDateString('pt-BR')} às {horaSel}</p>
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

        <div className="agendar-form">
          <label>Serviço</label>
          <select value={form.servico} onChange={set('servico')}>
            <option value="">Selecione...</option>
            {SERVICOS.map(s => <option key={s}>{s}</option>)}
          </select>

          <label>Profissional</label>
          <select value={form.profissional} onChange={set('profissional')}>
            <option value="">Selecione...</option>
            {PROFISSIONAIS.map(p => <option key={p}>{p}</option>)}
          </select>

          <label>Data</label>
          <input type="date" min={hoje} value={form.data} onChange={set('data')} />
        </div>

        {pronto && (
          <>
            <h3 className="horarios-title">Horários disponíveis</h3>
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
          </>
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
