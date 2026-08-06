import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { initSeed } from './utils/storage';

import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Buscar from './pages/Buscar';
import { ListaServicos, DetalheServico } from './pages/Servicos';
import { ListaProfissionais, PerfilProfissional } from './pages/Profissionais';
import { ListaSaloes, DetalheSalao } from './pages/Saloes';
import { EscolhaData, EscolhaHorario, Confirmacao, AgendamentoSucesso } from './pages/Agendar';
import Agendamentos from './pages/Agendamentos';
import { Favoritos, Notificacoes, Avaliacao, Historico } from './pages/Extras';
import { Perfil, EditarPerfil, Configuracoes, Suporte } from './pages/Perfil';
import Erro from './pages/Erro';

initSeed();

function PrivateRoute({ children }) {
  const { usuario } = useAuth();
  return usuario ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/splash" element={<Splash />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/erro" element={<Erro />} />

      <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path="/buscar" element={<PrivateRoute><Buscar /></PrivateRoute>} />
      <Route path="/servicos" element={<PrivateRoute><ListaServicos /></PrivateRoute>} />
      <Route path="/servico/:id" element={<PrivateRoute><DetalheServico /></PrivateRoute>} />
      <Route path="/profissionais" element={<PrivateRoute><ListaProfissionais /></PrivateRoute>} />
      <Route path="/profissional/:id" element={<PrivateRoute><PerfilProfissional /></PrivateRoute>} />
      <Route path="/saloes" element={<PrivateRoute><ListaSaloes /></PrivateRoute>} />
      <Route path="/salao/:id" element={<PrivateRoute><DetalheSalao /></PrivateRoute>} />

      <Route path="/agendar" element={<PrivateRoute><EscolhaData /></PrivateRoute>} />
      <Route path="/agendar/horario" element={<PrivateRoute><EscolhaHorario /></PrivateRoute>} />
      <Route path="/agendar/confirmar" element={<PrivateRoute><Confirmacao /></PrivateRoute>} />
      <Route path="/agendar/sucesso" element={<PrivateRoute><AgendamentoSucesso /></PrivateRoute>} />

      <Route path="/agendamentos" element={<PrivateRoute><Agendamentos /></PrivateRoute>} />
      <Route path="/favoritos" element={<PrivateRoute><Favoritos /></PrivateRoute>} />
      <Route path="/perfil" element={<PrivateRoute><Perfil /></PrivateRoute>} />

      <Route path="/notificacoes" element={<PrivateRoute><Notificacoes /></PrivateRoute>} />
      <Route path="/avaliar/:id" element={<PrivateRoute><Avaliacao /></PrivateRoute>} />
      <Route path="/historico" element={<PrivateRoute><Historico /></PrivateRoute>} />

      <Route path="/perfil/editar" element={<PrivateRoute><EditarPerfil /></PrivateRoute>} />
      <Route path="/perfil/configuracoes" element={<PrivateRoute><Configuracoes /></PrivateRoute>} />
      <Route path="/perfil/suporte" element={<PrivateRoute><Suporte /></PrivateRoute>} />

      <Route path="*" element={<Navigate to="/splash" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
