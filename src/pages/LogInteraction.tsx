import { Box, Typography } from '@mui/material';
import InteractionForm from '../components/forms/InteractionForm';
import ChatWindow from '../components/chat/ChatWindow';

export default function LogInteraction() {
  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* Left Area: 70% width, scrollable vertically */}
      <Box sx={{ flex: '0 0 70%', height: '100%', overflowY: 'auto', p: 4, bgcolor: '#f8fafc' }}>
        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold' }} color="text.primary" gutterBottom>
              Log HCP Interaction
            </Typography>
          </Box>
          <InteractionForm />
        </Box>
      </Box>

      {/* Right Area: 30% width, fixed, no scroll */}
      <Box sx={{ flex: '0 0 30%', height: '100%', borderLeft: '1px solid #e2e8f0', bgcolor: 'background.paper', overflow: 'hidden' }}>
        <ChatWindow />
      </Box>

    </Box>
  );
}
