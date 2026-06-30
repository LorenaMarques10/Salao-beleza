import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export default function Header() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="header">
      <div className="header-logo">🌹 TimeRight</div>
      {usuario && (
        <div className="header-right">
          <span className="header-nome">Olá, {usuario.nome.split(' ')[0]}</span>
          <button className="btn-logout" onClick={handleLogout}>Sair</button>
        </div>
      )}
    </header>
  );
}
