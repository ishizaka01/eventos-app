import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link as RouterLink, Outlet, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Layout() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function handleSair() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Gerenciador de Eventos
          </Typography>
          <Button color="inherit" component={RouterLink} to="/">
            Eventos
          </Button>
          {usuario && (
            <Typography variant="body2" sx={{ mx: 2, display: { xs: 'none', sm: 'block' } }}>
              {usuario.nome}
            </Typography>
          )}
          <Button color="inherit" startIcon={<LogoutIcon />} onClick={handleSair}>
            Sair
          </Button>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </>
  );
}
