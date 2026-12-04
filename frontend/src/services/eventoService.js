import api from './api';

export async function listarEventos() {
  const response = await api.get('/eventos');
  return response.data;
}

export async function buscarEvento(id) {
  const response = await api.get(`/eventos/${id}`);
  return response.data;
}

export async function criarEvento(evento) {
  const response = await api.post('/eventos', evento);
  return response.data;
}

export async function atualizarEvento(id, evento) {
  const response = await api.put(`/eventos/${id}`, evento);
  return response.data;
}

export async function excluirEvento(id) {
  await api.delete(`/eventos/${id}`);
}