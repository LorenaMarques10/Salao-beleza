import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAgendamentosByCliente, SALOES } from '../utils/storage';
import Header from '../components/Header';
import './Home.css';

const STATUS_MAP = { passado: 'Concluído', futuro: 'Agendado' };

function getStatus(data, hora) {
  const agDate = new Date(`${data}T${hora}:00`);
  return agDate < new Date() ? 'passado' : 'futuro';
}

export default function Home() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const agendamentos = getAgendamentosByCliente(usuario.email)
    .sort((a, b) => new Date(`${b.data}T${b.hora}`) - new Date(`${a.data}T${a.hora}`));

  return (
    <div className="page">
      <Header />
      <div className="home-container">
        <div className="home-banner">
          <p className="home-banner-sub">Bem-vinda ao</p>
          <h2 className="home-banner-title">TimeRight</h2>
          <button className="btn-primary" onClick={() => navigate('/agendar')}>
            + Agendar Horário
          </button>
        </div>

        <h3 className="section-title">Salões em Destaque</h3>
        <div className="saloes-scroll">
          {SALOES.map(s => (
            <div key={s.id} className="salao-card" onClick={() => navigate('/agendar')}>
              <div className="salao-avatar">{s.nome[0]}</div>
              <div className="salao-info">
                <strong>{s.nome}</strong>
                <span>{s.especialidade}</span>
                <div className="salao-meta">
                  <span className="salao-rating">★ {s.avaliacao}</span>
                  <span className="salao-dist">{s.distancia}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="section-title" style={{ marginTop: 28 }}>Meus Agendamentos</h3>

        {agendamentos.length === 0 ? (
          <p className="empty-msg">Nenhum agendamento ainda.</p>
        ) : (
          <div className="ag-list">
            {agendamentos.map(ag => {
              const status = getStatus(ag.data, ag.hora);
              const dataFmt = new Date(`${ag.data}T12:00`).toLocaleDateString('pt-BR');
              return (
                <div key={ag.id} className={`ag-card ag-${status}`}>
                  <div className="ag-info">
                    <strong>{ag.servico}</strong>
                    <span>{ag.profissional}</span>
                    <span>{dataFmt} às {ag.hora}</span>
                  </div>
                  <span className={`ag-badge ag-badge-${status}`}>{STATUS_MAP[status]}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
