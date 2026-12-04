import { useCallback, useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import {
  Alert, Box, Button, CircularProgress, IconButton, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ParticipanteDialog from '../components/ParticipanteDialog';
import { buscarEvento } from '../services/eventoService';
import { excluirParticipante, listarParticipantes } from '../services/participanteService';
import { formatarData } from '../utils/datas';
import { mensagemDeErro } from '../utils/erros';

export default function EventoDetalhesPage() {
  const { id } = useParams();

  const [evento, setEvento] = useState(null);
  const [participantes, setParticipantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');
  const [dialogAberto, setDialogAberto] = useState(false);
  const [selecionado, setSelecionado] = useState(null);

  const carregar = useCallback(async () => {
    setErro('');
    try {
      const [dadosEvento, dadosParticipantes] = await Promise.all([
        buscarEvento(id),
        listarParticipantes(id),
      ]);
      setEvento(dadosEvento);
      setParticipantes(dadosParticipantes);
    } catch (error) {
      setErro(mensagemDeErro(error));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    // A busca inicial é assíncrona e atualiza o estado quando a API responder.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    carregar();
  }, [carregar]);

  function abrirNovo() {
    setSelecionado(null);
    setDialogAberto(true);
  }

  function abrirEdicao(participante) {
    setSelecionado(participante);
    setDialogAberto(true);
  }

  function handleSalvo() {
    setDialogAberto(false);
    carregar();
  }

  async function handleExcluir(participante) {
    if (!window.confirm(`Remover "${participante.nome}" do evento?`)) return;
    try {
      await excluirParticipante(participante.id);
      await carregar();
    } catch (error) {
      setErro(mensagemDeErro(error));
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
    <>
      <Button startIcon={<ArrowBackIcon />} component={RouterLink} to="/" sx={{ mb: 2 }}>
        Voltar
      </Button>

      {erro && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {erro}
        </Alert>
      )}

      {evento && (
        <>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h4" gutterBottom>
              {evento.nome}
            </Typography>
            <Typography color="text.secondary" gutterBottom>
              {formatarData(evento.data)} - {evento.local}
            </Typography>
            <Typography>{evento.descricao || 'Sem descrição.'}</Typography>
          </Paper>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5">Participantes ({participantes.length})</Typography>
            <Button variant="contained" startIcon={<AddIcon />} onClick={abrirNovo}>
              Adicionar participante
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Nome</TableCell>
                  <TableCell>E-mail</TableCell>
                  <TableCell align="right">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {participantes.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      Nenhum participante neste evento.
                    </TableCell>
                  </TableRow>
                )}
                {participantes.map((participante) => (
                  <TableRow key={participante.id}>
                    <TableCell>{participante.nome}</TableCell>
                    <TableCell>{participante.email}</TableCell>
                    <TableCell align="right">
                      <IconButton color="primary" onClick={() => abrirEdicao(participante)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleExcluir(participante)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {dialogAberto && (
            <ParticipanteDialog
              open={dialogAberto}
              participante={selecionado}
              eventoId={id}
              onClose={() => setDialogAberto(false)}
              onSaved={handleSalvo}
            />
          )}
        </>
      )}
    </>
  );
}