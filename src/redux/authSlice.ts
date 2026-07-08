import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { 
    user: { 
      name: 'Sarah Connor', 
      role: 'Medical Science Liaison',
      avatar: 'SC'
    } 
  },
  reducers: {},
});

export default authSlice.reducer;
