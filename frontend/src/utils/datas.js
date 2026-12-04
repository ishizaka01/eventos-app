export function formatarData(data) {
  return new Date(`${data}T00:00:00`).toLocaleDateString('pt-BR');
}