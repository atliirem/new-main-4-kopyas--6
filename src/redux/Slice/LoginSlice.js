// redux/slices/authSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { loginThunk } from '../../../api/index';


const loginSlice = createSlice({
  name: 'Login',
  initialState: {
    user: null,
    token: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Kayıt hatası';
      });
  },
});


export default loginSlice.reducer;
