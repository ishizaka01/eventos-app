export function mensagemDeErro(error) {
  const data = error.response?.data;

  if (data?.errors) {
    return Object.values(data.errors).join(' | ');
  }
  if (data?.message) {
    return data.message;
  }
  if (error.request) {
    return 'Não foi possível conectar ao servidor. Verifique se a API está rodando.';
  }
  return 'Ocorreu um erro inesperado.';
}