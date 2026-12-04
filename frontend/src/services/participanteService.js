import api from './api';

export async function listarParticipantes(eventoId) {
  const response = await api.get('/participantes', { params: { eventoId } });
  return response.data;
}

export async function criarParticipante(participante) {
  const response = await api.post('/participantes', participante);
  return response.data;
}

export async function atualizarParticipante(id, participante) {
  const response = await api.put(`/participantes/${id}`, participante);
  return response.data;
}

export async function excluirParticipante(id) {
  await api.delete(`/participantes/${id}`);
}