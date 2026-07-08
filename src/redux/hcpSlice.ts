import { createSlice } from '@reduxjs/toolkit';

export interface HCP {
  id: string;
  name: string;
  hospital: string;
  specialization: string;
}

interface HCPState {
  list: HCP[];
}

const initialState: HCPState = {
  list: [
    { id: '1', name: 'Dr. Gregory House', hospital: 'Princeton-Plainsboro', specialization: 'Infectious Disease' },
    { id: '2', name: 'Dr. John Dorian', hospital: 'Sacred Heart', specialization: 'Internal Medicine' },
    { id: '3', name: 'Dr. Meredith Grey', hospital: 'Grey Sloan Memorial', specialization: 'General Surgery' },
  ],
};

const hcpSlice = createSlice({
  name: 'hcp',
  initialState,
  reducers: {},
});

export default hcpSlice.reducer;
