import { useState } from 'react';
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Alert, Button, CircularProgress, Link, Stack, TextField } from '@mui/material';
import AuthCard from '../components/AuthCard';
import useAuth from '../hooks/useAuth';
import { mensagemDeErro } from '../utils/erros';

export default function LoginPage() {
  const { autenticado, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ email: '', senha: '' });
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [errosCampos, setErrosCampos] = useState({});

  if (autenticado) {
    return <Navigate to={destino} replace />;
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
      await login(form.email, form.senha);
      navigate(destino, { replace: true });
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
    <AuthCard titulo="Entrar" subtitulo="Acesse o Gerenciador de Eventos.">
      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          {erro && <Alert severity="error">{erro}</Alert>}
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
            autoFocus
          />
          <TextField
            label="Senha"
            name="senha"
            type="password"
            autoComplete="current-password"
            value={form.senha}
            onChange={handleChange}
            error={Boolean(errosCampos.senha)}
            helperText={errosCampos.senha}
            required
          />
          <Button type="submit" variant="contained" size="large" disabled={enviando}>
            {enviando ? <CircularProgress size={24} /> : 'Entrar'}
          </Button>
          <Link component={RouterLink} to="/registro" textAlign="center">
            Não tem conta? Cadastre-se
          </Link>
        </Stack>
      </form>
    </AuthCard>
  );
}
