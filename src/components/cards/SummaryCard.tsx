import { Card, CardContent, Typography, Box, Divider, Button, Chip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';

export default function SummaryCard() {
  return (
    <Card sx={{ borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: 'none', maxWidth: 450 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }} color="primary" gutterBottom>
          Interaction Summary
        </Typography>
        <Divider sx={{ mb: 2 }} />
        
        <Box sx={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 1.5, mb: 2 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold' }}>Doctor:</Typography>
          <Typography variant="body2">Dr. Gregory House</Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold' }}>Hospital:</Typography>
          <Typography variant="body2">Princeton-Plainsboro</Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold' }}>Products:</Typography>
          <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
            <Chip label="CardioMax" size="small" />
            <Chip label="NeuroZen" size="small" />
          </Box>
          
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold' }}>Summary:</Typography>
          <Typography variant="body2">Discussed the efficacy of CardioMax in elderly patients. Doctor showed positive interest and requested clinical trial data.</Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'bold' }}>Follow-up:</Typography>
          <Typography variant="body2" color="error.main" sx={{ fontWeight: 'bold' }}>Send clinical trial data by Next Friday.</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
          <Button variant="outlined" size="small" startIcon={<EditIcon />}>
            Edit Summary
          </Button>
          <Button variant="contained" size="small" startIcon={<SaveIcon />}>
            Save Interaction
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
