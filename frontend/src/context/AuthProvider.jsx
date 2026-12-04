import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './AuthContext';
import { registrarAoNaoAutorizado } from '../services/api';
import * as authService from '../services/authService';
import { limparSessao, lerSessao, salvarSessao } from '../services/authStorage';

export default function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(() => lerSessao());

  const logout = useCallback(() => {
    limparSessao();
    setSessao(null);
  }, []);

  // Se a API responder 401 em uma rota protegida, a sessão é encerrada
  // e o ProtectedRoute redireciona para a tela de login.
  useEffect(() => {
    registrarAoNaoAutorizado(logout);
    return () => registrarAoNaoAutorizado(null);
  }, [logout]);

  const iniciarSessao = useCallback((dados) => {
    salvarSessao(dados);
    setSessao(dados);
  }, []);

  const login = useCallback(async (email, senha) => {
    iniciarSessao(await authService.login(email, senha));
  }, [iniciarSessao]);

  const registrar = useCallback(async (nome, email, senha) => {
    iniciarSessao(await authService.registrar(nome, email, senha));
  }, [iniciarSessao]);

  const value = useMemo(
    () => ({
      usuario: sessao ? { nome: sessao.nome, email: sessao.email } : null,
      autenticado: Boolean(sessao?.token),
      login,
      registrar,
      logout,
    }),
    [sessao, login, registrar, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
