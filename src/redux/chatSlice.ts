import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  showSummaryCard: boolean;
}

const initialState: ChatState = {
  messages: [
    {
      id: '1',
      sender: 'ai',
      text: 'Hello! Tell me what happened during your HCP interaction.',
    }
  ],
  isTyping: false,
  showSummaryCard: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.messages.push(action.payload);
    },
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    setShowSummary: (state, action: PayloadAction<boolean>) => {
      state.showSummaryCard = action.payload;
    },
  },
});

export const { addMessage, setTyping, setShowSummary } = chatSlice.actions;
export default chatSlice.reducer;
