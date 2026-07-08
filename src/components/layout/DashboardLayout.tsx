import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

export default function DashboardLayout() {
  return (
    <Box sx={{ height: '100vh', width: '100vw', overflow: 'hidden', bgcolor: 'background.default' }}>
      <Outlet />
    </Box>
  );
}
