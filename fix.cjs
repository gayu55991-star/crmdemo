const fs = require('fs');

function fixGrid(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/import \{ ([^}]*)Grid2 as Grid([^}]*) \} from '@mui\/material';/g, 'import { $1Grid$2 } from \'@mui/material\';');
  content = content.replace(/<Grid size=\{\{ xs: 12, sm: 6 \}\}>/g, '<Grid xs={12} sm={6}>');
  content = content.replace(/<Grid size=\{\{ xs: 12, md: 8 \}\}>/g, '<Grid xs={12} md={8}>');
  content = content.replace(/<Grid size=\{\{ xs: 12, md: 4 \}\}>/g, '<Grid xs={12} md={4}>');
  content = content.replace(/<Grid size=\{\{ xs: 12 \}\}>/g, '<Grid xs={12}>');
  
  content = content.replace(/<Grid item xs=\{12\} sm=\{6\}>/g, '<Grid xs={12} sm={6}>');
  content = content.replace(/<Grid item xs=\{12\} md=\{8\}>/g, '<Grid xs={12} md={8}>');
  content = content.replace(/<Grid item xs=\{12\} md=\{4\}>/g, '<Grid xs={12} md={4}>');
  content = content.replace(/<Grid item xs=\{12\}>/g, '<Grid xs={12}>');

  content = content.replace(/fontWeight=\"bold\"/g, 'sx={{ fontWeight: \'bold\' }}');
  content = content.replace(/fontWeight: 600/g, 'sx: { fontWeight: 600 }');
  content = content.replace(/fontWeight: 500/g, 'sx: { fontWeight: 500 }');

  content = content.replace(/InputLabelProps=\{\{ shrink: true \}\}/g, 'slotProps={{ inputLabel: { shrink: true } }}');
  
  fs.writeFileSync(file, content);
}

fixGrid('src/pages/LogInteraction.tsx');
fixGrid('src/components/forms/InteractionForm.tsx');
fixGrid('src/components/chat/ChatWindow.tsx');
fixGrid('src/components/cards/SummaryCard.tsx');
fixGrid('src/components/cards/AISuggestions.tsx');
fixGrid('src/components/layout/Sidebar.tsx');
