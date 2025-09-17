// src/redux/slices/authSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { loginThunk, signUpThunk } from '../../../api';

const initialState = {
  token: null,
  loading: false,
  error: null,
  user: undefined,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.loading = false;
      state.error = null;
      state.token= null;
    },
    setUserFromStorage(state, action) {
      state.user = action.payload;
      state.token = action.payload?.token ?? null;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload?.token ?? null;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Giriş hatası';
      })


      .addCase(signUpThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signUpThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload?.token ?? null;
      })
      .addCase(signUpThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Kayıt hatası';
      });
  },
});

export const { logout, setUserFromStorage } = authSlice.actions;
export default authSlice.reducer;
