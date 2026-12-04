import axios from 'axios';
import { lerSessao } from './authStorage';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
});

// Callback registrado pelo AuthProvider para encerrar a sessão quando o token expira.
let aoNaoAutorizado = null;

export function registrarAoNaoAutorizado(callback) {
  aoNaoAutorizado = callback;
}

// Envia o token JWT no cabeçalho Authorization em todas as requisições.
api.interceptors.request.use((config) => {
  const sessao = lerSessao();
  if (sessao?.token) {
    config.headers.Authorization = `Bearer ${sessao.token}`;
  }
  return config;
});

// Token ausente, inválido ou expirado em rota protegida: encerra a sessão.
// Erros de /auth/* (ex.: senha incorreta) são tratados na própria tela.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? '';
    if (error.response?.status === 401 && !url.startsWith('/auth/') && aoNaoAutorizado) {
      aoNaoAutorizado();
    }
    return Promise.reject(error);
  },
);

export default api;
