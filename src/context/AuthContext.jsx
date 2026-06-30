import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const s = localStorage.getItem('usuarioLogado');
    return s ? JSON.parse(s) : null;
  });

  function login(u) {
    localStorage.setItem('usuarioLogado', JSON.stringify(u));
    setUsuario(u);
  }

  function logout() {
    localStorage.removeItem('usuarioLogado');
    setUsuario(null);
  }

  return <AuthContext.Provider value={{ usuario, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }
