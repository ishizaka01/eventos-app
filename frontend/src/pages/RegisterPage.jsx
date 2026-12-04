import { useState } from 'react';
import { Link as RouterLink, Navigate, useNavigate } from 'react-router-dom';
import { Alert, Button, CircularProgress, Link, Stack, TextField } from '@mui/material';
import AuthCard from '../components/AuthCard';
import useAuth from '../hooks/useAuth';
import { mensagemDeErro } from '../utils/erros';

export default function RegisterPage() {
  const { autenticado, registrar } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ nome: '', email: '', senha: '' });
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [errosCampos, setErrosCampos] = useState({});

  if (autenticado) {
    return <Navigate to="/" replace />;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEnviando(true);
    setErro('');
    setErrosCampos({});

    try {
      await registrar(form.nome, form.email, form.senha);
      navigate('/', { replace: true });
    } catch (error) {
      const campos = error.response?.data?.errors;
      if (campos) {
        setErrosCampos(campos);
      } else {
        setErro(mensagemDeErro(error));
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <AuthCard titulo="Criar conta" subtitulo="Cadastre-se para gerenciar seus eventos.">
      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          {erro && <Alert severity="error">{erro}</Alert>}
          <TextField
            label="Nome"
            name="nome"
            autoComplete="name"
            value={form.nome}
            onChange={handleChange}
            error={Boolean(errosCampos.nome)}
            helperText={errosCampos.nome}
            required
            autoFocus
          />
          <TextField
            label="E-mail"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            error={Boolean(errosCampos.email)}
            helperText={errosCampos.email}
            required
          />
          <TextField
            label="Senha"
            name="senha"
            type="password"
            autoComplete="new-password"
            value={form.senha}
            onChange={handleChange}
            error={Boolean(errosCampos.senha)}
            helperText={errosCampos.senha || 'Mínimo de 6 caracteres'}
            required
          />
          <Button type="submit" variant="contained" size="large" disabled={enviando}>
            {enviando ? <CircularProgress size={24} /> : 'Cadastrar'}
          </Button>
          <Link component={RouterLink} to="/login" textAlign="center">
            Já tem conta? Entrar
          </Link>
        </Stack>
      </form>
    </AuthCard>
  );
}
