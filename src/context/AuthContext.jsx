import { createContext, useContext, useState } from 'react';
import { getFavoritos, toggleFavorito } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const s = localStorage.getItem('usuarioLogado');
    return s ? JSON.parse(s) : null;
  });
  const [favoritos, setFavoritos] = useState(() =>
    usuario ? getFavoritos(usuario.email) : []
  );

  function login(u) {
    localStorage.setItem('usuarioLogado', JSON.stringify(u));
    setUsuario(u);
    setFavoritos(getFavoritos(u.email));
  }

  function logout() {
    localStorage.removeItem('usuarioLogado');
    setUsuario(null);
    setFavoritos([]);
  }

  function toggleFav(profId) {
    if (!usuario) return;
    const nova = toggleFavorito(usuario.email, profId);
    setFavoritos([...nova]);
  }

  function atualizarUsuario(dados) {
    const novo = { ...usuario, ...dados };
    localStorage.setItem('usuarioLogado', JSON.stringify(novo));
    setUsuario(novo);
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout, favoritos, toggleFav, atualizarUsuario }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() { return useContext(AuthContext); }
