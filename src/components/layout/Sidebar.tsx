import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import PostAddIcon from '@mui/icons-material/PostAdd';
import HistoryIcon from '@mui/icons-material/History';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import EventIcon from '@mui/icons-material/Event';
import SettingsIcon from '@mui/icons-material/Settings';
import { useLocation, useNavigate } from 'react-router-dom';

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'HCP Directory', icon: <PeopleIcon />, path: '/directory' },
  { text: 'Log Interaction', icon: <PostAddIcon />, path: '/log-interaction' },
  { text: 'Interaction History', icon: <HistoryIcon />, path: '/history' },
  { text: 'AI Assistant', icon: <SmartToyIcon />, path: '/ai-assistant' },
  { text: 'Follow-ups', icon: <EventIcon />, path: '/follow-ups' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box sx={{ width: 260, bgcolor: 'background.paper', height: '100vh', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <SmartToyIcon color="primary" />
        <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>AI First CRM</Typography>
      </Box>
      <List sx={{ px: 2 }}>
        {menuItems.map((item) => {
          const active = location.pathname.includes(item.path);
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton 
                selected={active}
                onClick={() => navigate(item.path)}
                sx={{ 
                  borderRadius: 2, 
                  '&.Mui-selected': { bgcolor: '#eff6ff', color: 'primary.main', '&:hover': { bgcolor: '#dbeafe' } },
                  color: active ? 'primary.main' : '#64748b',
                  '&:hover': { bgcolor: '#f1f5f9' }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: active ? 600 : 500, fontSize: '0.9rem' }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
