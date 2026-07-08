import {
  Box, Card, CardContent, TextField,
  Button, Typography, RadioGroup, FormControlLabel,
  Radio, IconButton, Snackbar, Alert
} from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import SearchIcon from '@mui/icons-material/Search';
import AddBoxIcon from '@mui/icons-material/AddBox';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import SentimentNeutralIcon from '@mui/icons-material/SentimentNeutral';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import { updateField, resetForm } from '../../redux/interactionSlice';
import { useRef, useState } from 'react';
import { saveInteraction } from '../../services/interactionApi';

const interactionTypes = ['Meeting', 'Phone Call', 'Video Call', 'Conference', 'Email'];

export default function InteractionForm() {
  const dispatch = useDispatch();
  const formData = useSelector((state: RootState) => state.interaction);

  const [isListening, setIsListening] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false, message: '', severity: 'success'
  });
  const recognitionRef = useRef<any>(null);

  // ── Voice Note (Web Speech API) ──────────────────────────────
  const handleVoiceNote = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSnackbar({ open: true, message: 'Voice recognition is not supported in this browser.', severity: 'error' });
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      const current = formData.topicsDiscussed;
      dispatch(updateField({
        field: 'topicsDiscussed',
        value: current ? `${current}\n${transcript}` : transcript
      }));
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      setSnackbar({ open: true, message: `Voice capture failed (${event.error || 'unknown error'}). Please check microphone permissions.`, severity: 'error' });
    };

    recognition.start();
  };

  // ── Save to Database via API ──────────────────────────────────
  const handleSave = async () => {
    try {
      const result = await saveInteraction(formData);
      if (result.success) {
        setSnackbar({ open: true, message: `Interaction saved! (ID: ${result.id})`, severity: 'success' });
        // dispatch(resetForm()); // uncomment to clear form after save
      }
    } catch (err: any) {
      const msg = err?.code === 'ERR_NETWORK'
        ? 'Cannot reach the server. Is the backend running? (npm run server)'
        : 'Failed to save. Please try again.';
      setSnackbar({ open: true, message: msg, severity: 'error' });
    }
  };

  return (
    <>
      <Card sx={{ borderRadius: 2, boxShadow: 'none', border: '1px solid #e2e8f0' }}>
        <Box sx={{ borderBottom: '1px solid #e2e8f0', p: 2, bgcolor: '#f8fafc' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Interaction Details</Typography>
        </Box>
        <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>

          {/* Row 1: HCP Name & Interaction Type */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>HCP Name</Typography>
              <TextField
                fullWidth
                size="small"
                value={formData.hcpName || ''}
                slotProps={{ input: { readOnly: true } }}
                placeholder="Auto-filled by AI"
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Interaction Type</Typography>
              {/* Read-only text field — no dropdown arrow. AI fills this automatically. */}
              <TextField
                fullWidth
                size="small"
                value={formData.interactionType || ''}
                slotProps={{ input: { readOnly: true } }}
                placeholder="Auto-filled by AI"
              />
            </Box>
          </Box>

          {/* Row 2: Date & Time */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Date</Typography>
              <TextField type="date" fullWidth size="small" value={formData.interactionDate || ''} slotProps={{ input: { readOnly: true } }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Time</Typography>
              <TextField type="time" fullWidth size="small" value={formData.interactionTime || ''} slotProps={{ input: { readOnly: true } }} />
            </Box>
          </Box>

          {/* Attendees */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Attendees</Typography>
            <TextField fullWidth size="small" value={formData.attendees || ''} slotProps={{ input: { readOnly: true } }} placeholder="Auto-filled by AI" />
          </Box>

          {/* Topics Discussed */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Topics Discussed</Typography>
            <Box sx={{ position: 'relative' }}>
              <TextField
                fullWidth
                multiline
                rows={3}
                value={formData.topicsDiscussed || ''}
                slotProps={{ input: { readOnly: true } }}
                placeholder="Auto-filled by AI or use voice note below"
              />
              {/* Voice mic button — active, not disabled */}
              <IconButton
                size="small"
                onClick={handleVoiceNote}
                sx={{
                  position: 'absolute', bottom: 8, right: 8,
                  color: isListening ? 'error.main' : 'action.active',
                  animation: isListening ? 'pulse 1s infinite' : 'none',
                  '@keyframes pulse': {
                    '0%': { opacity: 1 },
                    '50%': { opacity: 0.4 },
                    '100%': { opacity: 1 },
                  }
                }}
              >
                <MicIcon fontSize="small" />
              </IconButton>
            </Box>
            <Button
              variant="outlined"
              size="small"
              onClick={handleVoiceNote}
              startIcon={<MicIcon />}
              sx={{
                mt: 1, borderRadius: 4, textTransform: 'none',
                bgcolor: isListening ? '#fee2e2' : '#f1f5f9',
                color: isListening ? '#dc2626' : '#475569',
                borderColor: isListening ? '#dc2626' : '#e2e8f0',
              }}
            >
              {isListening ? 'Listening... Click to Stop' : 'Summarize from Voice Note'}
            </Button>
          </Box>

          {/* Materials / Samples */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Materials Shared / Samples Distributed</Typography>

            <Box sx={{ border: '1px solid #e2e8f0', borderRadius: 1, p: 2, mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Materials Shared</Typography>
                <Button disabled size="small" variant="outlined" startIcon={<SearchIcon />} sx={{ textTransform: 'none' }}>Search/Add</Button>
              </Box>
              <Typography variant="body2" color={formData.materialsShared?.length > 0 ? 'text.primary' : 'text.secondary'} sx={{ fontStyle: formData.materialsShared?.length > 0 ? 'normal' : 'italic' }}>
                {formData.materialsShared?.length > 0 ? formData.materialsShared.join(', ') : 'No materials added.'}
              </Typography>
            </Box>

            <Box sx={{ border: '1px solid #e2e8f0', borderRadius: 1, p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.secondary' }}>Samples Distributed</Typography>
                <Button disabled size="small" variant="outlined" startIcon={<AddBoxIcon />} sx={{ textTransform: 'none' }}>Add Sample</Button>
              </Box>
              <Typography variant="body2" color={formData.samplesDistributed?.length > 0 ? 'text.primary' : 'text.secondary'} sx={{ fontStyle: formData.samplesDistributed?.length > 0 ? 'normal' : 'italic' }}>
                {formData.samplesDistributed?.length > 0 ? formData.samplesDistributed.join(', ') : 'No samples added.'}
              </Typography>
            </Box>
          </Box>

          {/* Sentiment */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Observed/Inferred HCP Sentiment</Typography>
            <RadioGroup row value={formData.sentiment || ''}>
              <FormControlLabel value="Positive" control={<Radio size="small" disabled />}
                label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.85rem' }}><SentimentSatisfiedAltIcon fontSize="small" sx={{ color: 'success.main' }} /> Positive</Box>}
              />
              <FormControlLabel value="Neutral" control={<Radio size="small" disabled />}
                label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.85rem' }}><SentimentNeutralIcon fontSize="small" sx={{ color: 'warning.main' }} /> Neutral</Box>}
              />
              <FormControlLabel value="Negative" control={<Radio size="small" disabled />}
                label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '0.85rem' }}><SentimentVeryDissatisfiedIcon fontSize="small" sx={{ color: 'error.main' }} /> Negative</Box>}
              />
            </RadioGroup>
          </Box>

          {/* Outcomes */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Outcomes</Typography>
            <TextField fullWidth multiline rows={2} value={formData.outcomes || ''} slotProps={{ input: { readOnly: true } }} placeholder="Auto-filled by AI" />
          </Box>

          {/* Follow-up Actions */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>Follow-up Actions</Typography>
            <TextField fullWidth multiline rows={2} value={formData.followUpActions || ''} slotProps={{ input: { readOnly: true } }} placeholder="Auto-filled by AI" />
          </Box>

          {/* AI Suggested Follow-ups */}
          <Box sx={{ mt: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block', fontWeight: 'bold' }}>AI Suggested Follow-ups:</Typography>
            <Typography variant="body2" sx={{ color: '#2563EB', cursor: 'pointer', '&:hover': { textDecoration: 'underline' }, mb: 0.5 }}>+ Schedule follow-up meeting in 2 weeks</Typography>
            <Typography variant="body2" sx={{ color: '#2563EB', cursor: 'pointer', '&:hover': { textDecoration: 'underline' }, mb: 0.5 }}>+ Send OncoBoost Phase III PDF</Typography>
            <Typography variant="body2" sx={{ color: '#2563EB', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>+ Add Dr. Sharma to advisory board invite list</Typography>
          </Box>

          {/* Save Button */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save Interaction
            </Button>
          </Box>

        </CardContent>
      </Card>

      {/* Success / Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }} onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
