import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EventosPage from './pages/EventosPage';
import EventoFormPage from './pages/EventoFormPage';
import EventoDetalhesPage from './pages/EventoDetalhesPage';

export default function App() {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />

      {/* Rotas protegidas: exigem usuário autenticado */}
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<EventosPage />} />
          <Route path="/eventos/novo" element={<EventoFormPage />} />
          <Route path="/eventos/:id" element={<EventoDetalhesPage />} />
          <Route path="/eventos/:id/editar" element={<EventoFormPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
