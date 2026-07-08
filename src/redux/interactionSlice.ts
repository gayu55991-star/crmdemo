import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface InteractionState {
  hcpName: string;
  hospital: string;
  specialization: string;
  interactionType: string;
  interactionDate: string;
  interactionTime: string;
  attendees: string;
  productsDiscussed: string[];
  topicsDiscussed: string;
  materialsShared: string[];
  samplesDistributed: string[];
  sentiment: 'Positive' | 'Neutral' | 'Negative' | '';
  outcomes: string;
  followUpRequired: boolean;
  followUpDate: string;
  summary: string;
  followUpActions: string;
}

const initialState: InteractionState = {
  hcpName: '',
  hospital: '',
  specialization: '',
  interactionType: '',
  interactionDate: '',
  interactionTime: '',
  attendees: '',
  productsDiscussed: [],
  topicsDiscussed: '',
  materialsShared: [],
  samplesDistributed: [],
  sentiment: '',
  outcomes: '',
  followUpRequired: false,
  followUpDate: '',
  summary: '',
  followUpActions: '',
};

const interactionSlice = createSlice({
  name: 'interaction',
  initialState,
  reducers: {
    updateField: (state, action: PayloadAction<{ field: keyof InteractionState; value: any }>) => {
      // @ts-ignore
      state[action.payload.field] = action.payload.value;
    },
    setInteraction: (state, action: PayloadAction<Partial<InteractionState>>) => {
      return { ...state, ...action.payload };
    },
    resetForm: () => initialState,
  },
});

export const { updateField, setInteraction, resetForm } = interactionSlice.actions;
export default interactionSlice.reducer;
