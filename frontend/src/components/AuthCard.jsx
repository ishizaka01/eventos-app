import { Box, Paper, Typography } from '@mui/material';

// Moldura compartilhada pelas telas de login e cadastro.
export default function AuthCard({ titulo, subtitulo, children }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
      <Paper sx={{ p: 4, width: '100%', maxWidth: 420 }}>
        <Typography variant="h5" gutterBottom>
          {titulo}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          {subtitulo}
        </Typography>
        {children}
      </Paper>
    </Box>
  );
}
