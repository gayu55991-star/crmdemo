import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  activeTab: number;
}

const initialState: UiState = {
  activeTab: 0,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<number>) => {
      state.activeTab = action.payload;
    },
  },
});

export const { setActiveTab } = uiSlice.actions;
export default uiSlice.reducer;
