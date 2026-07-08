import { Box, Card, CardContent, Typography, List, ListItem, ListItemIcon, ListItemText, Chip, Divider } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import HistoryIcon from '@mui/icons-material/History';
import WarningIcon from '@mui/icons-material/Warning';
import InsightsIcon from '@mui/icons-material/Insights';
import LightbulbIcon from '@mui/icons-material/Lightbulb';

export default function AISuggestions() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <LightbulbIcon color="primary" />
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>AI Insights</Typography>
      </Box>

      {/* Suggested Follow-up */}
      <Card sx={{ borderRadius: 3, borderLeft: '4px solid #3b82f6' }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <EventIcon color="action" fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }} color="text.secondary">Suggested Follow-up</Typography>
          </Box>
          <Typography variant="body2">Schedule a webinar invite on Cardiology Updates next month.</Typography>
        </CardContent>
      </Card>

      {/* Suggested Products */}
      <Card sx={{ borderRadius: 3, borderLeft: '4px solid #10b981' }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <VaccinesIcon color="action" fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }} color="text.secondary">Suggested Products</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Chip label="CardioMax" size="small" sx={{ bgcolor: '#d1fae5', color: '#047857', sx: { fontWeight: 600 } }} />
            <Chip label="NeuroZen" size="small" sx={{ bgcolor: '#d1fae5', color: '#047857', sx: { fontWeight: 600 } }} />
          </Box>
        </CardContent>
      </Card>

      {/* Previous Visits */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <HistoryIcon color="action" fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }} color="text.secondary">Previous Visits</Typography>
          </Box>
          <List disablePadding>
            <ListItem disablePadding sx={{ mb: 1 }}>
              <ListItemText primary="Virtual Call" secondary="12 May 2026" primaryTypographyProps={{ variant: 'body2', sx: { fontWeight: 500 } }} />
            </ListItem>
            <Divider component="li" />
            <ListItem disablePadding sx={{ mt: 1 }}>
              <ListItemText primary="In-person Visit" secondary="03 Apr 2026" primaryTypographyProps={{ variant: 'body2', sx: { fontWeight: 500 } }} />
            </ListItem>
          </List>
        </CardContent>
      </Card>

      {/* Risk Level */}
      <Card sx={{ borderRadius: 3, borderLeft: '4px solid #f59e0b' }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <WarningIcon color="action" fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }} color="text.secondary">Risk Level</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip label="Medium" size="small" sx={{ bgcolor: '#fef3c7', color: '#b45309', sx: { fontWeight: 600 } }} />
            <Typography variant="body2" color="text.secondary">Potential drop in prescribing CardioMax.</Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Next Best Action */}
      <Card sx={{ borderRadius: 3, borderLeft: '4px solid #8b5cf6' }}>
        <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <InsightsIcon color="action" fontSize="small" />
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }} color="text.secondary">Next Best Action</Typography>
          </Box>
          <Typography variant="body2">Share recent clinical trial results for CardioMax regarding elderly patients.</Typography>
        </CardContent>
      </Card>

    </Box>
  );
}
