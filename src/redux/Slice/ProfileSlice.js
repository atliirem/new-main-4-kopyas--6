import { createSlice } from '@reduxjs/toolkit';
import { getMeThunk } from '../../../api';

const initialState = {
  user: null,       
  profile: null,   
  loading: false,
  error: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    builder
    .addCase(getMeThunk.pending,   (s) => { s.loading = true; s.error = null; })

     .addCase(getMeThunk.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
     
     .addCase(getMeThunk.rejected,  (s, a) => { s.loading = false; s.error = a.error?.message || 'Profil alınamadı'; });

   
  },
});
export default profileSlice.reducer;
