import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Alert, Box, Button, CircularProgress, Paper, Stack, TextField, Typography,
} from '@mui/material';
import { atualizarEvento, buscarEvento, criarEvento } from '../services/eventoService';
import { mensagemDeErro } from '../utils/erros';

const EVENTO_VAZIO = { nome: '', descricao: '', data: '', local: '' };

export default function EventoFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editando = Boolean(id);

  const [form, setForm] = useState(EVENTO_VAZIO);
  const [loading, setLoading] = useState(editando);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [errosCampos, setErrosCampos] = useState({});

  useEffect(() => {
    if (!editando) return;

    async function carregar() {
      try {
        const evento = await buscarEvento(id);
        setForm({
          nome: evento.nome ?? '',
          descricao: evento.descricao ?? '',
          data: evento.data ?? '',
          local: evento.local ?? '',
        });
      } catch (error) {
        setErro(mensagemDeErro(error));
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, [id, editando]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSalvando(true);
    setErro('');
    setErrosCampos({});

    try {
      if (editando) {
        await atualizarEvento(id, form);
      } else {
        await criarEvento(form);
      }
      navigate('/');
    } catch (error) {
      const campos = error.response?.data?.errors;
      if (campos) {
        setErrosCampos(campos);
      } else {
        setErro(mensagemDeErro(error));
      }
    } finally {
      setSalvando(false);
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>
        {editando ? 'Editar evento' : 'Novo evento'}
      </Typography>

      {erro && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {erro}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          <TextField
            label="Nome"
            name="nome"
            value={form.nome}
            onChange={handleChange}
            error={Boolean(errosCampos.nome)}
            helperText={errosCampos.nome}
            required
          />
          <TextField
            label="Descrição"
            name="descricao"
            value={form.descricao}
            onChange={handleChange}
            multiline
            rows={3}
          />
          <TextField
            label="Data"
            name="data"
            type="date"
            value={form.data}
            onChange={handleChange}
            error={Boolean(errosCampos.data)}
            helperText={errosCampos.data}
            slotProps={{ inputLabel: { shrink: true } }}
            required
          />
          <TextField
            label="Local"
            name="local"
            value={form.local}
            onChange={handleChange}
            error={Boolean(errosCampos.local)}
            helperText={errosCampos.local}
            required
          />
          <Stack direction="row" spacing={2} justifyContent="flex-end">
            <Button onClick={() => navigate('/')} disabled={salvando}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained" disabled={salvando}>
              {salvando ? <CircularProgress size={24} /> : 'Salvar'}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  );
}