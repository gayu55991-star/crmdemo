import { Box, InputBase, Typography, Button, Avatar, IconButton, Tooltip } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import SendIcon from '@mui/icons-material/Send';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setInteraction } from '../../redux/interactionSlice';
import { RootState } from '../../redux/store';
import { parseInteractionText } from '../../utils/mockAiParser';

interface Message {
  id: number;
  role: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const getTime = () =>
  new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

export default function ChatWindow() {
  const dispatch = useDispatch();
  const currentState = useSelector((state: RootState) => state.interaction);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'ai',
      text: 'Hi! Describe your interaction here and I\'ll automatically fill the form. Try: "Met Dr. Priya Sharma today at Apollo Hospital at 2 PM. Discussed OncoBoost. She was very positive. Agreed to prescribe. Follow up next week."',
      timestamp: getTime(),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleDelete = (id: number) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const handleEdit = (id: number, text: string) => {
    setInputValue(text);
    handleDelete(id);
  };

  const handleLog = () => {
    if (!inputValue.trim() || isProcessing) return;

    const userText = inputValue.trim();
    setInputValue('');

    // Add user message to chat
    setMessages(prev => [
      ...prev,
      { id: Date.now(), role: 'user', text: userText, timestamp: getTime() },
    ]);

    setIsProcessing(true);

    setTimeout(() => {
      const extracted = parseInteractionText(userText, currentState);
      dispatch(setInteraction(extracted));

      // Build a readable AI reply summarising what was extracted
      const filled: string[] = [];
      if (extracted.hcpName) filled.push(`HCP: **${extracted.hcpName}**`);
      if (extracted.interactionType) filled.push(`Type: **${extracted.interactionType}**`);
      if (extracted.interactionDate) filled.push(`Date: **${extracted.interactionDate}**`);
      if (extracted.interactionTime) filled.push(`Time: **${extracted.interactionTime}**`);
      if (extracted.topicsDiscussed) filled.push(`Topics: **${extracted.topicsDiscussed}**`);
      if (extracted.materialsShared?.length) filled.push(`Materials: **${extracted.materialsShared.join(', ')}**`);
      if (extracted.samplesDistributed?.length) filled.push(`Samples: **${extracted.samplesDistributed.join(', ')}**`);
      if (extracted.sentiment) filled.push(`Sentiment: **${extracted.sentiment}**`);
      if (extracted.outcomes) filled.push(`Outcomes: **${extracted.outcomes}**`);
      if (extracted.followUpActions) filled.push(`Follow-up: **${extracted.followUpActions}**`);

      const aiReply = filled.length > 0
        ? `Got it! I've filled in the following fields:\n${filled.join('\n')}`
        : "I couldn't extract specific details from that message. Could you include the doctor's name, date, time, or topics discussed?";

      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, role: 'ai', text: aiReply, timestamp: getTime() },
      ]);

      setIsProcessing(false);
    }, 1000);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
      {/* Header */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1, borderBottom: '1px solid #e2e8f0' }}>
        <SmartToyIcon color="primary" fontSize="small" />
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>AI Assistant</Typography>
          <Typography variant="caption" color="text.secondary">Log interaction via chat</Typography>
        </Box>
      </Box>

      {/* Chat Messages */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {messages.map(msg => (
          <Box
            key={msg.id}
            sx={{
              display: 'flex',
              flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
              alignItems: 'flex-start',
              gap: 1,
            }}
          >
            {/* Avatar */}
            <Avatar
              sx={{
                width: 28, height: 28, flexShrink: 0,
                bgcolor: msg.role === 'ai' ? '#2563eb' : '#64748b',
                fontSize: '0.75rem',
              }}
            >
              {msg.role === 'ai' ? <SmartToyIcon sx={{ fontSize: 16 }} /> : <PersonIcon sx={{ fontSize: 16 }} />}
            </Avatar>

            {/* Bubble Container */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '82%' }}>
              
              {/* Bubble */}
              <Box
                sx={{
                  bgcolor: msg.role === 'user' ? '#2563eb' : '#f1f5f9',
                  color: msg.role === 'user' ? '#fff' : 'text.primary',
                  borderRadius: msg.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  px: 1.5, py: 1,
                  position: 'relative',
                  '&:hover .message-actions': { opacity: 1 },
                }}
              >
                {/* Render bold markers */}
                <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                  {msg.text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
                    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                  )}
                </Typography>
                
                {/* Edit/Delete Actions (User only) */}
                {msg.role === 'user' && (
                  <Box
                    className="message-actions"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      right: 0,
                      opacity: 0,
                      transition: 'opacity 0.2s',
                      bgcolor: '#fff',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      borderRadius: 1,
                      display: 'flex',
                      gap: 0.5,
                      p: 0.5,
                    }}
                  >
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => handleEdit(msg.id, msg.text)} sx={{ p: 0.25, color: '#2563eb' }}>
                        <EditIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton size="small" onClick={() => handleDelete(msg.id)} sx={{ p: 0.25, color: '#dc2626' }}>
                        <DeleteIcon sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                )}
              </Box>

              <Typography variant="caption" sx={{ opacity: 0.6, display: 'block', mt: 0.25, fontSize: '0.65rem' }}>
                {msg.timestamp}
              </Typography>
            </Box>
          </Box>
        ))}

        {/* Typing indicator */}
        {isProcessing && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ width: 28, height: 28, bgcolor: '#2563eb' }}>
              <SmartToyIcon sx={{ fontSize: 16 }} />
            </Avatar>
            <Box sx={{ bgcolor: '#f1f5f9', borderRadius: '12px 12px 12px 2px', px: 1.5, py: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>Extracting details…</Typography>
            </Box>
          </Box>
        )}

        {/* Auto-scroll anchor */}
        <div ref={bottomRef} />
      </Box>

      {/* Input Bar */}
      <Box sx={{ p: 2, borderTop: '1px solid #e2e8f0' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ flex: 1, border: '1px solid #cbd5e1', borderRadius: 2, px: 2, py: 0.75, bgcolor: '#fff' }}>
            <InputBase
              placeholder="Describe interaction..."
              fullWidth
              multiline
              maxRows={3}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleLog();
                }
              }}
              disabled={isProcessing}
              sx={{ fontSize: '0.9rem' }}
            />
          </Box>
          <Button
            variant="contained"
            sx={{ bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' }, minWidth: 44, px: 0, height: 40, borderRadius: 2 }}
            onClick={handleLog}
            disabled={!inputValue.trim() || isProcessing}
          >
            <SendIcon fontSize="small" />
          </Button>
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
          Press Enter to send · Shift+Enter for new line
        </Typography>
      </Box>
    </Box>
  );
}
