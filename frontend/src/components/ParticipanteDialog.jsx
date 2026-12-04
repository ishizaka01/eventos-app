import { useState } from 'react';
import {
  Alert, Button, CircularProgress, Dialog, DialogActions,
  DialogContent, DialogTitle, Stack, TextField,
} from '@mui/material';
import { atualizarParticipante, criarParticipante } from '../services/participanteService';
import { mensagemDeErro } from '../utils/erros';

const PARTICIPANTE_VAZIO = { nome: '', email: '' };

export default function ParticipanteDialog({ open, participante, eventoId, onClose, onSaved }) {
  const editando = Boolean(participante);

  const [form, setForm] = useState(() =>
    participante
      ? { nome: participante.nome, email: participante.email }
      : PARTICIPANTE_VAZIO,
  );
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [errosCampos, setErrosCampos] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSalvando(true);
    setErro('');
    setErrosCampos({});

    const dados = { ...form, evento: { id: Number(eventoId) } };

    try {
      if (editando) {
        await atualizarParticipante(participante.id, dados);
      } else {
        await criarParticipante(dados);
      }
      onSaved();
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

  return (
    <Dialog open={open} onClose={salvando ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle>{editando ? 'Editar participante' : 'Novo participante'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {erro && <Alert severity="error">{erro}</Alert>}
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
              label="E-mail"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              error={Boolean(errosCampos.email)}
              helperText={errosCampos.email}
              required
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={salvando}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={salvando}>
            {salvando ? <CircularProgress size={24} /> : 'Salvar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}