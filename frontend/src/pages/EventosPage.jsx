import { useCallback, useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert, Box, Button, CircularProgress, IconButton, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { excluirEvento, listarEventos } from '../services/eventoService';
import { formatarData } from '../utils/datas';
import { mensagemDeErro } from '../utils/erros';

export default function EventosPage() {
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');

  const carregar = useCallback(async () => {
    setErro('');
    try {
      setEventos(await listarEventos());
    } catch (error) {
      setErro(mensagemDeErro(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // A busca inicial é assíncrona e atualiza o estado quando a API responder.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    carregar();
  }, [carregar]);

  async function handleExcluir(evento) {
    if (!window.confirm(`Excluir o evento "${evento.nome}"?`)) return;
    try {
      await excluirEvento(evento.id);
      await carregar();
    } catch (error) {
      setErro(mensagemDeErro(error));
    }
  }

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4">Eventos</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          component={RouterLink}
          to="/eventos/novo"
        >
          Novo evento
        </Button>
      </Box>

      {erro && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {erro}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell>Data</TableCell>
                <TableCell>Local</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {eventos.length === 0 && !erro && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    Nenhum evento cadastrado.
                  </TableCell>
                </TableRow>
              )}
              {eventos.map((evento) => (
                <TableRow key={evento.id}>
                  <TableCell>{evento.nome}</TableCell>
                  <TableCell>{formatarData(evento.data)}</TableCell>
                  <TableCell>{evento.local}</TableCell>
                  <TableCell align="right">
                    <IconButton component={RouterLink} to={`/eventos/${evento.id}`}>
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton
                      color="primary"
                      component={RouterLink}
                      to={`/eventos/${evento.id}/editar`}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleExcluir(evento)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </>
  );
}