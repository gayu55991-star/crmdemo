import { AppBar, Avatar, Box, IconButton, InputBase, Toolbar, Badge } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';

export default function Navbar() {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'background.paper', borderBottom: '1px solid #e2e8f0', color: 'text.primary' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f1f5f9', borderRadius: 2, px: 2, py: 0.5, width: 300 }}>
          <SearchIcon sx={{ color: '#94a3b8', mr: 1 }} />
          <InputBase placeholder="Search HCPs, logs, or files..." sx={{ flex: 1, fontSize: '0.9rem' }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton>
            <Badge badgeContent={3} color="error">
              <NotificationsIcon sx={{ color: '#64748b' }} />
            </Badge>
          </IconButton>
          <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>{user.avatar}</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
